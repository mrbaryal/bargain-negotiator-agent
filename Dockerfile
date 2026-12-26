FROM nginx:alpine
COPY index.html styles.css script.js /usr/share/nginx/html/
RUN chmod -R a+rX /usr/share/nginx/html
RUN sed -i 's/listen       80;/listen       8080;/' /etc/nginx/conf.d/default.conf
EXPOSE 8080
