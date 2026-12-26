(() => {
  'use strict';

  const fullTurn = 2 * Math.PI;
  const angularSteps = 52;
  const axialSteps = 16;
  const initialYaw = -0.64;
  const initialPitch = 0.28;
  const colors = {
    outer: [117, 179, 192],
    inner: [70, 120, 139],
    end: [149, 199, 207],
    cut: [198, 224, 230],
    slice: [230, 171, 87]
  };

  function point(model, u, r, theta) {
    const p = r * Math.cos(theta);
    const q = r * Math.sin(theta);
    const [start, end] = model.bounds;
    const along = u - (start + end) / 2;
    return model.axis === 'x' ? [along, p, q] : [p, along, q];
  }

  function mesh(model, at, angle, sliceOnly) {
    const faces = [];
    const ends = [];
    const [start, end] = model.bounds;
    const strip = (u, theta) => [
      point(model, u, model.inner(u), theta),
      point(model, u, model.outer(u), theta)
    ];
    const section = (u, a, b, color) => {
      const [i0, o0] = strip(u, a);
      const [i1, o1] = strip(u, b);
      faces.push({points:[i0, o0, o1, i1], color});
    };
    const partial = angle < fullTurn - 1e-8;
    const steps = Math.max(1, Math.ceil(angle / fullTurn * angularSteps));
    const half = 0.021 * (end - start);
    const left = Math.max(start, at - half);
    const right = Math.min(end, at + half);
    const samples = [...new Set([
      ...Array.from({length:axialSteps + 1}, (_, i) => start + (end - start) * i / axialSteps),
      left, at, right
    ])].sort((a,b)=>a-b);
    const hasInner = samples.some(u => model.inner(u) > 0);

    if (!angle) {
      const edges = samples.map(u => strip(u, 0));
      const profile = [...edges.map(edge => edge[1]), ...edges.reverse().map(edge => edge[0])];
      return {faces, ends, strip, profile};
    }
    for (let j = 0; j < steps; j++) {
      const a = angle * j / steps;
      const b = angle * (j + 1) / steps;
      if (sliceOnly) {
        section(at, a, b, 'slice');
        continue;
      }
      for (let i = 1; i < samples.length; i++) {
        const u = samples[i - 1], v = samples[i];
        const highlighted = u >= left && v <= right;
        const [ua, va, vb, ub] = [strip(u,a), strip(v,a), strip(v,b), strip(u,b)];
        faces.push({points:[ua[1], va[1], vb[1], ub[1]], color:highlighted ? 'slice' : 'outer'});
        if (hasInner) {
          faces.push({points:[
            ua[0], va[0], vb[0], ub[0]
          ], color:highlighted ? 'slice' : 'inner'});
        }
      }
      section(start, a, b, 'end');
      section(end, a, b, 'end');
    }
    if (partial && !sliceOnly) {
      for (const theta of [0, angle]) {
        for (let i = 1; i < samples.length; i++) {
          const u = samples[i - 1], v = samples[i];
          const [i0,o0] = strip(u,theta), [i1,o1] = strip(v,theta);
          faces.push({points:[i0, o0, o1, i1], color:u >= left && v <= right ? 'slice' : 'cut'});
        }
      }
    }
    if (sliceOnly) {
      for (const radius of [model.outer(at), model.inner(at)]) {
        if (radius) ends.push(Array.from({length:steps + 1}, (_,j)=>point(model,at,radius,angle*j/steps)));
      }
      if (partial) ends.push(strip(at, 0), strip(at, angle));
    }
    return {faces, ends, strip};
  }

  function camera(yaw, pitch) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    const m = Math.cos(pitch), n = Math.sin(pitch);
    return ([x,y,z]) => [c*x + s*z, m*y - n*(-s*x + c*z), n*y + m*(-s*x + c*z)];
  }

  function shade(color, points) {
    const [a,b,,d] = points;
    const u = b.map((v,i)=>v-a[i]), v = d.map((q,i)=>q-a[i]);
    const nx = u[1]*v[2]-u[2]*v[1], ny = u[2]*v[0]-u[0]*v[2], nz = u[0]*v[1]-u[1]*v[0];
    const length = Math.hypot(nx,ny,nz) || 1;
    const facing = nz >= 0 ? 1 : -1;
    const light = 0.86 + 0.19*facing*(-0.36*nx+0.62*ny+0.67*nz)/length;
    return 'rgb(' + colors[color].map(c=>Math.round(Math.min(255,c*light))).join(',') + ')';
  }

  function paint({ctx,width,height,model,geometry,at,angle,sliceOnly,yaw,pitch,label}) {
    const rotate = camera(yaw, pitch);
    const [start, end] = model.bounds;
    const extent = Math.hypot(model.maxRadius, (end - start) / 2);
    const margin = 0.17 * extent;
    const scale = Math.min(width - 40, height - 42) / (2 * extent + margin);
    const project = ([x,y]) => [width/2 + x*scale, height/2 - y*scale];
    const screen = p=>project(rotate(p));
    function path(points) {
      ctx.beginPath();
      points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    }
    function line(points, color, thickness = 1.1, dash = []) {
      path(points.map(screen));
      ctx.strokeStyle = color;
      ctx.lineWidth = thickness;
      ctx.setLineDash(dash);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    const axis = t=>point(model,t,0,0);
    line([axis(start - margin),axis(end + margin)], '#708d9a', 1.5, [5,4]);

    if (!angle && !sliceOnly) {
      path(geometry.profile.map(screen));
      ctx.closePath();
      ctx.fillStyle = '#c8e7ed';
      ctx.fill();
      ctx.strokeStyle = '#4090a2';
      ctx.lineWidth = 1.3;
      ctx.stroke();
    }
    const faces = geometry.faces.map(({points,color})=>{
      const rotated = points.map(rotate);
      const depth = rotated.reduce((sum,p)=>sum+p[2],0)/rotated.length;
      return {points:rotated,color,depth};
    }).sort((a,b)=>a.depth-b.depth);

    for (const {points,color} of faces) {
      path(points.map(project));
      ctx.closePath();
      ctx.fillStyle = shade(color,points);
      ctx.fill();
      ctx.strokeStyle = ctx.fillStyle;
      ctx.lineWidth = 0.75;
      ctx.stroke();
    }

    if (!angle) line(geometry.strip(at,0), '#b7671a', 4);
    for (const edge of geometry.ends) line(edge, '#984d14', 1.8);
    // The end of the axis is an orientation cue even when the solid occludes its centre.
    const front = rotate(axis(end))[2] >= rotate(axis(start))[2];
    const beyond = front ? end + margin : start - margin;
    line([axis(front ? end : start),axis(beyond)], '#537789', 1.4, [5,4]);
    const [lx,ly] = screen(axis(beyond));
    ctx.fillStyle = '#294b60';
    ctx.font = '600 12px system-ui, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, Math.min(width-52,Math.max(9,lx+8)), Math.max(10,Math.min(height-10,ly+8)));
  }

  function attach(canvas, {surface, instruction, viewYaw = initialYaw}) {
    let model, at = 1, angle = 0, sliceOnly = false, geometry;
    let yaw = viewYaw, pitch = initialPitch;
    canvas.tabIndex = 0;
    if (instruction) canvas.setAttribute('aria-describedby', instruction);
    const draw = surface(canvas, (ctx,width,height)=>{
      if (!model) return;
      paint({ctx,width,height,model,geometry,at,angle,sliceOnly,yaw,pitch,label:model.axisLabel});
    });

    function orbit(dx,dy) {
      yaw = (yaw + dx) % fullTurn;
      pitch = Math.max(-Math.PI/2, Math.min(Math.PI/2, pitch + dy));
      draw();
    }

    let drag;
    canvas.addEventListener('pointerdown', event=>{
      if (drag || event.button !== 0) return;
      canvas.setPointerCapture(event.pointerId);
      drag = {id:event.pointerId,x:event.clientX,y:event.clientY};
      canvas.classList.add('is-dragging');
    });
    canvas.addEventListener('pointermove', event=>{
      if (drag?.id !== event.pointerId) return;
      orbit((event.clientX-drag.x)*0.012,(event.clientY-drag.y)*0.012);
      drag.x = event.clientX;
      drag.y = event.clientY;
    });
    function endDrag(event) {
      if (drag?.id !== event.pointerId) return;
      drag = undefined;
      canvas.classList.remove('is-dragging');
    }
    canvas.addEventListener('pointerup',endDrag);
    canvas.addEventListener('pointercancel',endDrag);
    canvas.addEventListener('lostpointercapture',endDrag);
    const keys = {ArrowLeft:[-.18,0],ArrowRight:[.18,0],ArrowUp:[0,-.18],ArrowDown:[0,.18]};
    canvas.addEventListener('keydown',event=>{
      if (!Object.hasOwn(keys,event.key)) return;
      event.preventDefault();
      orbit(...keys[event.key]);
    });

    return {
      update(nextModel,nextAt,degrees,only){
        model = {
          ...nextModel,
          bounds:nextModel.bounds ?? [0,2],
          inner:typeof nextModel.inner === 'function' ? nextModel.inner : () => nextModel.inner
        };
        at = nextAt;
        angle = degrees * Math.PI / 180;
        sliceOnly = only;
        geometry = mesh(model,at,angle,sliceOnly);
        draw();
      },
      reset(){
        yaw = viewYaw;
        pitch = initialPitch;
        draw();
      }
    };
  }

  window.Revolution = {attach};
})();
