(() => {
  const short = (prompt, answer, working, expected) => ({prompt, parts:[{answer, working, expected}]});
  const part = (prompt, answer, working, expected) => ({prompt, answer, working, expected});
  const multi = (prompt, ...parts) => ({prompt, parts});
  window.CHECKPOINTS = {
    7: [
      short('Differentiate 4x⁵ − 3x + 1.','20x⁴ − 3','Apply the power rule to each term. The derivative of 1 is zero.'),
      short('Differentiate 6/x² for x ≠ 0.','−12/x³','Rewrite as 6x⁻² and multiply by −2.'),
      short('Differentiate (3x − 2)⁴.','12(3x − 2)³','Differentiate the outside power and multiply by 3.'),
      short('Find the gradient of y = x² at x = −3.','−6','y′ = 2x. Substitute x = −3.','−6'),
      short('Find the second derivative of y = 2x³ − x².','12x − 2','First obtain 6x² − 2x and differentiate again.'),
      multi('The curve is y = x³ − 2x + 4.',
        part('Find dy/dx.','3x² − 2','Use the power rule and eliminate the constant.'),
        part('Find the gradient at x = 2.','10','Substitute into 3x² − 2.','10'),
        part('Find the equation of the tangent at x = 2.','y = 10x − 12','The point is (2,8). Use y − 8 = 10(x − 2).'),
        part('Find the equation of the normal at x = 2.','y = −x/10 + 41/5','Use slope −1/10 through (2,8).')),
      multi('The curve y = ax² + bx + 3 passes through (2,11) and has gradient 6 there.',
        part('Show that 4a + 2b = 8.','4a + 2b = 8.','Substitute x = 2 and y = 11 into the curve equation.'),
        part('Form a second equation in a and b.','4a + b = 6','The derivative is 2ax + b. At x = 2 it equals 6.'),
        part('Hence find a and b.','a = 1 and b = 2.','Subtract the slope equation from the point equation to find b. Substitute back.'))
    ],
    8: [
      short('Find the x-coordinate of the stationary point of y = x² − 8x + 1.','4','Set the derivative 2x − 8 equal to zero.','4'),
      short('Determine where f′(x) > 0 if f(x) = x² − 4x.','x > 2','Solve 2x − 4 > 0.'),
      short('Classify a stationary point at which f″ = −3.','Local maximum','The second derivative is negative at a stationary point.'),
      short('If s = 2t³, find ds/dt at t = 2.','24','ds/dt = 6t², so substitute t = 2.','24'),
      short('A circle has r = 3 cm and dr/dt = 1 cm/s. Find dA/dt.','6π cm²/s','Multiply dA/dr = 2πr by 1 cm/s.','6*pi'),
      multi('The curve is y = x³ − 6x² + 9x + 1.',
        part('Find the first and second derivatives.','3x² − 12x + 9 and 6x − 12','Apply the power rule twice, one line at a time.'),
        part('Find the stationary points.','(1,5) and (3,1)','Factor f′ as 3(x − 1)(x − 3). Evaluate y at both roots.'),
        part('Classify both points.','Local max (1,5); local min (3,1).','f″(1) = −6 and f″(3) = 6.'),
        part('Find where the gradient is negative.','1 < x < 3','The two linear factors of f′ have opposite signs between the roots.')),
      multi('A rectangular garden against a wall uses 60 m of fence on three sides. Its width perpendicular to the wall is x.',
        part('Express the length in terms of x.','60 − 2x','Two widths and one length give 2x + L = 60.'),
        part('Show that A = 60x − 2x².','A = 60x − 2x²','Multiply x by 60 − 2x and expand.'),
        part('Find x for maximum area and justify it.','x = 15 m','Solve A′ = 60 − 4x = 0. A″ = −4 < 0, and the parabola has a single maximum.','15'),
        part('Find the maximum area.','450 m²','For x = 15, L = 30. Multiply 15 by 30.','450'))
    ],
    9: [
      short('Integrate 6x² − 4x + 5 with respect to x.','2x³ − 2x² + 5x + C','Increase each power by one and divide by the new power. Include C.'),
      short('Integrate (2x + 1)⁻³ with respect to x.','−1/[4(2x + 1)²] + C','Divide by the new power −2 and by the inner slope 2.'),
      short('Evaluate ∫ from 0 to 2 of 3x² dx.','8','The antiderivative is x³. Evaluate 2³ − 0³.','8'),
      short('Evaluate ∫ from 1 to ∞ of x⁻³ dx.','1/2','Use an upper bound b. Evaluate 1/2 − 1/(2b²), then take the limit.','1/2'),
      short('Find the area below y = 2x from x = 0 to 4.','16','Integrate 2x, which stays nonnegative across the interval.','16'),
      multi('A curve has dy/dx = 6x − 4 and passes through (1,3).',
        part('Integrate dy/dx.','y = 3x² − 4x + C','Reverse the power rule for each term.'),
        part('Find C.','C = 4','Use 3 = 3 − 4 + C.','4'),
        part('Write the equation of the curve.','y = 3x² − 4x + 4','Put C = 4 into the antiderivative.'),
        part('Find the stationary point.','(2/3, 8/3)','Set 6x − 4 = 0 then evaluate y at x = 2/3.')),
      multi('Region R lies between y = x² and y = 4x.',
        part('Find the coordinates of both intersections.','(0,0) and (4,16)','Equate x² with 4x. Factor x(x − 4) = 0, then evaluate y.'),
        part('Find the exact area of R.','32/3 square units','Integrate top minus bottom, 4x − x², over [0,4].','32/3'),
        part('Find the exact volume when R is rotated about the x-axis.','2048π/15 cubic units','Integrate π[(4x)² − (x²)²] over [0,4]. The inner radius is x².','2048*pi/15'))
    ]
  };
  window.BRIDGE = multi('The curve is y = x²(3 − x) for 0 ≤ x ≤ 3.',
    part('Find the stationary point with 0 < x < 3.','(2,4)','f′(x) = 3x(2 − x). Its only root inside (0,3) is x = 2. Then f(2) = 4.'),
    part('Determine its nature and find the equation of the tangent there.','Local maximum, tangent y = 4.','f″(2) = −6, so the point is a local maximum. The tangent is horizontal through (2,4).'),
    part('Find the exact area bounded by the curve, its tangent, and the y-axis.','4 square units','Integrate 4 − x²(3 − x) over [0,2]. The antiderivative 4x − x³ + x⁴/4 gives 4.','4'));
})();
