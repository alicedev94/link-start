FROM denoland/deno:1.44

WORKDIR /app

USER deno

COPY deno.json ./
RUN deno cache --reload src/routes/index.ts

COPY . .

EXPOSE 8000

CMD ["deno", "task", "start"]
