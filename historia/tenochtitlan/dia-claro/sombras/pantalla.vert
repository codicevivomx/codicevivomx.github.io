in vec2 q; out vec2 vQ; void main() { vQ = q * .5 + .5; gl_Position = vec4(q, PROF, 1.); }
