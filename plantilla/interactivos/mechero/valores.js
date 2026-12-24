// Lo que el quemador comparte con las páginas que lo usan y no necesita el resto de su código (separación lo lee al abrir).
export const CALOR = { quema: 49, aviso: 44 };   // la piel se quema desde 49 °C; desde 44 °C ya se siente caliente y se avisa
export const TIBIO = "Todavía se siente caliente: espera a que se enfríe un poco más.";
export const LLAVE_0 = 8;           // ° de la palanca sin gas (verificar con la llave de la escuela)
export const INICIAL = { llave: 0, collarin: 0, cerillo: "guardado", encendido: false, gas_suelto_s: 0, tipo_de_flama: "apagada",
  tubo_caliente: false, llamarada: false, huele_a_gas: false, cerillo_consumido: false, flama_calada: false, flama_sopla: false, quemadura: false };
