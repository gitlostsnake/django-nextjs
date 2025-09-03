# Docker Django Setup

This repository provides a quick way to set up a Django project using Docker.

---

## Getting Started

### 1. Clone the repository
```bash
cd /path/to/your/projects
git clone https://github.com/gitlostsnake/docker-django.git
cd docker-django
```

### 2. Run Docker
Make sure you have **Docker** installed and running.  
Then build and start the containers:
```bash
docker compose up --build
```

### - Then in a seperate terminal
cd /path/to/your/projects/docker-django

### 3. Apply migrations
Run database migrations inside the container:
```bash
docker compose exec web python manage.py migrate
```

### 4. Create a superuser
Set up an admin account for your project:
```bash
docker compose exec web python manage.py createsuperuser
```

### 5. Collect static files
This is for the django admin section
```bash
docker compose exec django python manage.py collectstatic --noinput
```

---

## Project ready to view
Homepage - Visit http://localhost

Django admin - Visit http://localhost/api/admin/ 

Django is proxied to api so anything getting to api will go directly to django.

## Start Building

- Begin with your **home page**.  
- **Account signup and login** are already implemented with the required backend functionality.  
- Only minimal frontend work is provided — extend and customize it as needed.  

---

## Backend Development
- If you don't have Pyenv install it through brew on mac. This keeps a very clean python and pipenv set up. Installing 
 Pipenv on every version of python you have is a little tedious but you never have to worry about pipenv working with 
 older versions of python
 
    ```bash
    cd /path/to/your/projects/THISProject/backend
    ```
- Use Pyenv and set the local version of python to whatever is specified in the docker file.
    ```bash
    FROM python:3.11.11-slim-bullseye
    ```
    ```bash
    pyenv install 3.11.11
    ```
    ```bash
    pyenv local 3.11.11
    ```  
- Then install pipenv on the local version of python.
    ```bash
    pip install pipenv
    ```
- Then finally start the shell and install all dependecies
    ```bash
    pipenv shell
    ```    
    ```bash
    pipenv install
    ```    
  
From here you will be able to do things like python manage.py startapp APPNAME

## Notes

- Ensure Docker Desktop (or Docker Engine + Compose) is running before starting.  
- To stop the containers when done:
  ```bash
  docker compose down
  ```
