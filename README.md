# Simple-Chat-Spring-Boot

Un proiect demo care arată cum poți construi un chat simplu în timp real 
cu **Spring Boot** și **WebSockets (STOMP + SockJS)**.

## 🔧 Funcționalități
- Conectare clienți prin WebSocket.
- Trimitere și recepționare mesaje în timp real.
- UI minimalist în HTML, CSS și JavaScript.
- Fără persistență: mesajele există doar cât timp e sesiunea activă.

## 🛠️ Tehnologii
- **Backend:** Java 17+, Spring Boot (Web, WebSocket, Messaging)
- **Frontend:** HTML, CSS, JavaScript, SockJS, Stomp.js
- **Build Tool:** Maven

## :gear: Setup and build

- Clonare: 
`git clone https://github.com/PredescuSebastianIon/Simple-Chat-Spring-Boot.git;`
- Compilare: `./mvnw compile`
- Rulare
    * Metoda 1: `./mvnw spring-boot:run`
    * `./mvnw package; java -jar target/simple-chat-service-0.0.1-SNAPSHOT.jar`
- Serverul de chat este disponibil la `http://localhost:8080`

## 📜 License
Acest proiect se afla sub urmatoare licenta: [MIT License](LICENSE).
