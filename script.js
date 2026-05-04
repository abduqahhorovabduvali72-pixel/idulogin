let current = 0;

document.addEventListener("DOMContentLoaded", () => {

    const steps = document.querySelectorAll(".step");

    function showStep(i) {
        steps.forEach(step => step.classList.remove("active"));
        steps[i].classList.add("active");
    }

    // 👉 NEXT tugmalar
    document.querySelectorAll(".next").forEach(btn => {
        btn.addEventListener("click", () => {

            // 1-bosqich
            if (current === 0) {
                let name = document.getElementById("name").value.trim();
                let surname = document.getElementById("surname").value.trim();
                let age = document.getElementById("age").value.trim();

                if (!name || !surname || !age) {
                    alert("Hammasini to'ldir!");
                    return;
                }
            }

            
            if (current === 1) {
                let job = document.getElementById("job").value.trim();
                let exp = document.getElementById("exp").value.trim();
                let address = document.getElementById("address").value.trim();
                let phone = document.getElementById("phone").value.trim();

                if (!job || !exp || !address || !phone) {
                    alert("Hammasini to'ldir!");
                    return;
                }

                if (!phone.startsWith("+998")) {
                    alert("Telefon +998 bilan boshlansin!");
                    return;
                }

                let code = phone.slice(4, 6);

                if (code === "33" || code === "50" || code === "70") {
                    alert("Bu operatorga ruxsat yo'q!");
                    return;
                }
            }

            current++;
            showStep(current);
        });
    });

    
    document.getElementById("finish").addEventListener("click", () => {
        let login = document.getElementById("login").value.trim();
        let password = document.getElementById("password").value.trim();

        if (!login || !password) {
            alert("Hammasini to'ldir!");
            return;
        }

        if (password.length < 8) {
            alert("Parol kamida 8 ta bo'lishi kerak!");
            return;
        }

        current++;
        showStep(current);
    });

    document.getElementById("toUsers").addEventListener("click", () => {
        let list = document.getElementById("users");
        list.innerHTML = "";

        let users = [
            "Abduqahhorov Abduvali","Fazliddin Raxmatov","Bektemir Meleqoziyev","Jasur Qodirov",
            "Azizbek Karimov","Sardor Toshmatov","Shoxrux Nematov","Umidjon Ergashev",
            "Diyorbek Xasanov","Otabek Xudoyberdiyev","Sanjar Raximov","Akmal Sodiqov",
            "Jamshid Tursunov","Farrux Yoqubov","Rustam Sobirov","Anvarbek Bozorov",
            "Zafarbek Qosimov","Oybek Nurmatov","Sherzod Rahmonov","Boburjon Ibragimov",
            "Mirjalol Saidov","Shavkat Ruziboyev","Dilshodjon Abdukarimov","Bekmurod Aliyev",
            "Jahongir Salimov","Abbosbek Niyozov","Doniyor Xolmurodov","Komiljon Yusupov",
            "Asilbek Normatov","Ulugbek Erkinov","Islom Karimov","Temur Aliyev",
            "Nodirbek Xasanov","Baxtiyor Raxmonov","Ilhomjon Qodirov","Sarvarbek Tursunov",
            "Zohidbek Yoqubov","Davronbek Sobirov","Sirojiddin Bozorov","Xurshid Qosimov",
            "Firdavs Nurmatov","Oybek Rahmonov","Sherali Ibragimov","Shukurjon Saidov",
            "Komron Ruziboyev","Abdulloh Abdukarimov","Bekzod Aliyev","Javohir Salimov",
            "Asadbek Niyozov","Suhrob Xolmurodov","Baxtiyor Yusupov","Ziyodbek Normatov",
            "Sardor Erkinov","Abror Karimov","Doston Xasanov","Shamsiddin Qodirov",
            "Farruxbek Tursunov","Temurbek Yoqubov","Siroj Sobirov","Rustambek Bozorov",
            "Azamat Qosimov","Nurbek Nurmatov","Akbar Rahmonov","Iskandar Ibragimov",
            "Sherzod Saidov","Zafar Ruziboyev","Dilshod Abdukarimov","Bekmurod Aliyev",
            "Jahongir Salimov","Abbos Niyozov","Doniyor Xolmurodov","Komil Yusupov",
            "Asilbek Normatov","Ulugbek Erkinov","Sardor Karimov","Jasurbek Xasanov",
            "Aziz Qodirov","Shoxrux Tursunov","Umid Yoqubov","Diyor Sobirov",
            "Otabek Bozorov","Sanjar Qosimov","Akmal Nurmatov","Jamshid Rahmonov",
            "Farrux Ibragimov","Rustam Saidov","Anvar Ruziboyev","Zafar Abdukarimov",
            "Oybek Aliyev","Sherzod Salimov","Abdulaziz Hamidov","Murodjon Aliyev",
            "Sirojiddin Xasanov","Bekzod Turgunov","Shahzod Karimov","Zafarbek Raximov"
        ];

        users.forEach((user, index) => {
            let li = document.createElement("li");
            li.textContent = (index + 1) + " - " + user;
            list.appendChild(li);
        });

        current++;
        showStep(current);
    });

    
    document.getElementById("toSite").addEventListener("click", () => {
        window.location.href = "https://t.me/idu_mahalliy";
    });

    showStep(current);
});