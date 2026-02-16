let tours = [{
    img: "img/freepik-gradient-flat-horizons-travel-leisure-logo-20260215105340LR6B-removebg-preview.png",
    place: "sout africa",
    activity: "safari",
    rating: "3",
    statue: true,
    id: 1
}];

let rec = [{
    img: "img/freepik-gradient-flat-horizons-travel-leisure-logo-20260215105340LR6B-removebg-preview.png",
    place: "switzrland",
    activity: "snowbording",
    rating: "4",
    statue: false,
    id: 2
}];
function add(){
    rec.forEach((r,index)=>{
        if (r.statue==true) {
            rec.splice(index,1)
            tours.push(r)
            }
        })  
    render()
}
function del() {
    tours.forEach((tour,index)=>{
        if (tour.statue==false){
            tours.splice(index,1)
            rec.push(tour)
        }
    })
    render()
}
function add1() {

    add()
}

let mylist = true;

function flip() {
    mylist = !mylist;
    render();
}

function rnd(list) {
    let card = document.getElementById("list");
    card.innerHTML = "";
    list.forEach((item) => {
        const li = document.createElement("li");
        li.setAttribute("class","card")
        li.setAttribute("id",`${item.id}`)
        li.innerHTML = `
        <section>
            <div class="card-image">
                <img src=${item.img} alt=${item.place}>
            </div>
            <div class="card-content">
                <span>${item.activity},</span>
                <span>${item.place}</span>
                <div class="rating">rating:${item.rating}/5</div>
                <div class="card-buttons">
                    <button class="button">
                        ${mylist ? "Delete" : "Add"}
                    </button>
                </div>
            </div>
        </section>`
        if (mylist) {
            // move to rec
            li.querySelector(".button").addEventListener("click", (li)=>{
                list.forEach((item1)=>{
                    if (item1.id==item.id) {
                        item1.statue=false
                    }
                })
                del()
            })
        } else {
            // move to tours
            li.querySelector(".button").addEventListener("click",(li)=>{
                list.forEach((item1)=>{
                    if (item1.id==item.id) {
                        item1.statue=true
                    }
                })
                add()
            })
        }
        card.appendChild(li);
    })
}

function render() {
    const rectton = document.getElementById("AI");
    const chatton=document.getElementsByClassName("button")
    if (mylist) {
        rectton.innerText = "Recommended";
        rnd(tours);
    } else {
        rectton.innerText = "my list";
        rnd(rec);
    }
}

// add listener ONLY ONCE
document.getElementById("AI").addEventListener("click", flip);
render()


