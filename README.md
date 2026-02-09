# Basic Commands
docker pull – Downloads a Docker image from Docker Hub or a remote registry.  
docker images – Lists all Docker images available on the local system.  
docker ps – Displays all currently running Docker containers.  
docker ps -a – Displays all containers, including stopped ones.  
docker run – Creates and starts a new container from a Docker image.  
docker run -it – Runs a container in interactive mode with a terminal.  
docker stop – Stops a running Docker container gracefully.  
docker start – Starts a stopped Docker container.  
docker run -p host_port:container_port image – Maps a host machine port to a container port to allow external access.  
docker logs -f container – Streams real-time logs from a running container.  
docker exec -it container bash – Opens an interactive Bash shell inside a running container.  
docker inspect container – Shows detailed low-level information about a Docker container.  
