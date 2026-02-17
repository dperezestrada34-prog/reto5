#**Proyecto QA Docker – Stack de Observabilidad**

Este proyecto simula un pipeline de QA que expone métricas de calidad de pruebas (flake_rate) y las visualiza en Grafana usando Docker Compose.

**Contenido del proyecto**

server.js Servidor Node.js que expone la métrica flake_rate en /metrics.

docker-compose.yml nos Levanta los contenedores test-metrics, prometheus y grafana.

prometheus/prometheus.yml nos Configuración de Prometheus para scrapear métricas del contenedor test-metrics.

README.md → Instrucciones para levantar y revisar el proyecto.

evidencias/ → Capturas de pantalla de los pasos realizados.

**Instrucciones para levantar el proyecto**

**Clonar el repositorio:**

git clone https://github.com/dperezestrada34-prog/reto5.git


**Entrar a la carpeta del proyecto:**

cd reto5


**Levantar todos los contenedores:**

docker-compose up -d


**Verificar que los contenedores estén corriendo:**

docker ps

Probar el endpoint de métricas
curl http://localhost:8080/metrics


Deberías ver algo así: flake_rate 0.08

**Abrir Prometheus**

URL: http://localhost:9090/targets

Verifica que el target test-metrics:8080 esté UP.**

**Abrir Grafana**

URL: http://localhost:3000

Login por defecto: admin/admin

Configura la fuente de datos apuntando a: http://prometheus:9090

Revisar el panel Stat mostrando flake_rate = 0.08.
