// three.js llega a las páginas por un «importmap» (microscopio-demo/vendor) y no trae tipos: para la revisión de tipos
// se declara como «cualquier cosa». Los tipos del kit se revisan en lo que es del kit, no en three.
declare module "three" { const T: any; export = T; }
declare module "three/addons/*" { const T: any; export = T; }
