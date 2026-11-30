export const buildingVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const buildingFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uComplexityNorm;
  uniform float uCoverageNorm;
  uniform float uHasCursor;
  uniform float uHasTestFailure;
  uniform float uBlastIntensity;
  uniform float uBlastWaveRadius;
  uniform vec3 uEpicenterPos;
  uniform float uIsHovered;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    // Base architectural heatmap: Cyan (healthy/covered) -> Crimson (complex/uncovered)
    vec3 lowRiskColor = vec3(0.05, 0.74, 0.88);
    vec3 highRiskColor = vec3(0.96, 0.22, 0.36);
    float riskFactor = clamp(uComplexityNorm * 0.65 + (1.0 - uCoverageNorm) * 0.35, 0.0, 1.0);
    vec3 baseColor = mix(lowRiskColor, highRiskColor, riskFactor);

    // Procedural architectural window grid
    float floorGrid = step(0.18, fract(vWorldPos.y * 2.2));
    float windowCol = step(0.22, fract(vUv.x * 6.0));
    float windowMask = floorGrid * windowCol;

    vec3 lightDir = normalize(vec3(0.45, 0.85, 0.35));
    float diff = max(dot(vNormal, lightDir), 0.30);
    vec3 litColor = baseColor * diff * (0.65 + 0.35 * windowMask);

    // Live developer cursor luminescence (Emerald pulse)
    if (uHasCursor > 0.5) {
      float cursorPulse = 0.65 + 0.35 * sin(uTime * 4.5);
      vec3 cursorGlow = vec3(0.10, 1.0, 0.62) * cursorPulse * 0.90;
      litColor += cursorGlow * (0.4 + 0.6 * windowMask);
    }

    // Recent CI/Vitest failure luminescence (Crimson strobe)
    if (uHasTestFailure > 0.5) {
      float failStrobe = 0.5 + 0.5 * sin(uTime * 8.0);
      vec3 failGlow = vec3(1.0, 0.08, 0.18) * (0.6 + 0.7 * failStrobe);
      litColor = mix(litColor, failGlow, 0.55);
    }

    // Interactive blast radius neon shockwave ripple
    if (uBlastIntensity > 0.01) {
      float distFromEpicenter = distance(vWorldPos.xz, uEpicenterPos.xz);
      float ringBand = 1.0 - smoothstep(0.0, 2.8, abs(distFromEpicenter - uBlastWaveRadius));
      vec3 neonShockColor = vec3(1.0, 0.15, 0.88);
      vec3 sustainedStress = vec3(0.98, 0.45, 0.08) * uBlastIntensity * 0.65;

      litColor += sustainedStress;
      litColor += neonShockColor * ringBand * uBlastIntensity * 1.5;
    }

    if (uIsHovered > 0.5) {
      litColor += vec3(0.25, 0.30, 0.35);
    }

    gl_FragColor = vec4(litColor, 1.0);
  }
`;