// agua.vert — el plano del agua, del ojo al horizonte.
in vec2 q; uniform mat4 uVP; uniform vec3 uOjoA; void main() { gl_Position = uVP * vec4(uOjoA.xy + q * 70000., uOjoA.z, 1.); }
