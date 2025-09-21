## Tarea TS 1.1 Claudio Posas

- Para compilar los archivos en TS usaremos el comando ("ts-node src/ejercicio#.ts") y modificaremos nuestro package.json para compilar cada archivo del ejercicio segun su numero en la seccion de scripts:
  Ejemplo:
            "scripts": {
            "build": "tsc",
            "dev": "ts-node src/ejercicio1.ts",
            "start": "node dist/ejercicio1.js"
            }

- Para ejecutar el script build
```bash
npm run build
```    

- Para ejecutar el script dev
```bash
npm run dev
```