#!/bin/bash


gnome-terminal -- bash -c "cd /opt/BackendNew/; java -jar thejobs.jar --spring.profiles.active=dev; exec bash"

gnome-terminal -- bash -c "cd /opt/Frontend/life_client_record/; ng serve --host=client.cooplife.lk --port=4221; exec bash"
