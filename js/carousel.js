let carouselArr = [];

class Carousel {

    constructor(image, title, url) {
        this.Image = image;
        this.Title = title;
        this.Url = url;
    }
      
    static Start(arr) {
        if (arr) {
            if (arr.length > 0) {
                Carousel._sequence = 0;
                Carousel._size = arr.length;
                Carousel._arr = arr; 
                
                // Cria a estrutura visual das setas
                Carousel._setupLayout();
                
                // Carrega a primeira imagem imediatamente
                Carousel._render(); 
                
                // Inicia o contador de 5 segundos
                Carousel._resetInterval();
            }
        } else {
            throw "Method Start need a Array Variable.";
        }
    }

    static _setupLayout() {
        let carouselElement = document.getElementById("carousel");
        if (!carouselElement) return;
        
        if (!document.getElementById("carousel-prev-btn")) {
            let prevBtn = document.createElement("a");
            prevBtn.id = "carousel-prev-btn";
            prevBtn.className = "carousel-arrow prev";
            prevBtn.innerHTML = "&#10094;";
            prevBtn.href = "javascript:void(0);";
            prevBtn.setAttribute("onclick", "Carousel.Prev();");

            let nextBtn = document.createElement("a");
            nextBtn.id = "carousel-next-btn";
            nextBtn.className = "carousel-arrow next";
            nextBtn.innerHTML = "&#10095;";
            nextBtn.href = "javascript:void(0);";
            nextBtn.setAttribute("onclick", "Carousel.Next();");

            carouselElement.appendChild(prevBtn);
            carouselElement.appendChild(nextBtn);
        }
    }

    static _resetInterval() {
        if (Carousel._interval) clearInterval(Carousel._interval);
        Carousel._interval = setInterval(function() { Carousel.Next(); }, 5000);
    }

    static Next() {
        if (!Carousel._arr || Carousel._arr.length === 0) return;
        let nextSequence = (Carousel._sequence + 1) % Carousel._size;
        Carousel._applyFadeTransition(nextSequence);
    }

    static Prev() {
        if (!Carousel._arr || Carousel._arr.length === 0) return;
        let prevSequence = (Carousel._sequence - 1 + Carousel._size) % Carousel._size;
        Carousel._applyFadeTransition(prevSequence);
    }

    static _applyFadeTransition(targetIndex) {
        let carouselElement = document.getElementById("carousel");
        
        if (carouselElement) {
            carouselElement.style.opacity = "0"; 

            setTimeout(() => {
                Carousel._sequence = targetIndex;
                Carousel._render();
                carouselElement.style.opacity = "1"; 
                Carousel._resetInterval(); 
            }, 300); 
        } else {
            Carousel._sequence = targetIndex;
            Carousel._render();
        }
    }

    static _render() {
        let carouselElement = document.getElementById("carousel");
        let titleElement = document.getElementById("carousel-title");
        
        if (!Carousel._arr || !Carousel._arr[Carousel._sequence]) return;
        let currentItem = Carousel._arr[Carousel._sequence];

        let imgName = currentItem.Image || currentItem.image || "";
        let textTitle = currentItem.Title || currentItem.title || "";
        let linkUrl = currentItem.Url || currentItem.url || "#";

        if (carouselElement && imgName !== "") {
            carouselElement.style.backgroundImage = `url('img/${imgName}')`;
            carouselElement.style.backgroundSize = "cover";
            carouselElement.style.backgroundPosition = "center";
            carouselElement.style.backgroundRepeat = "no-repeat";
        }

        if (titleElement) {
            titleElement.innerHTML = `<a href="${linkUrl}">${textTitle}</a>`;
        }
    }
}