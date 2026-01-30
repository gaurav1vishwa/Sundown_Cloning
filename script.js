const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});

let container = document.querySelector("#page3 #container");
let image = document.getElementById("image");

container.addEventListener("mouseenter", function () {
    image.style.display = "block";
});
container.addEventListener("mouseleave", function () {
    image.style.display = "none";
});

let boxes = document.querySelectorAll("#page3 .box");

boxes.forEach(function (box) {
    box.addEventListener("mouseenter", function () {
        // अगर माउस इमेज पर है, तो कुछ मत करो
        if (image.matches(":hover")) {
       return;
        } 
        else {
  let content = box.querySelector(".content");
        let link = content.getAttribute("data-image");
        image.style.backgroundImage = `url(${link})`;
        }
      
    });
});





function all_project_container(){
let heading1 = document.querySelector("#page5 .container .left .top .heading1");
let heading2 = document.querySelector("#page5 .container .left .top .heading2");
let heading3 = document.querySelector("#page5 .container .left .top .heading3");
let rightbox= document.querySelector("#page5 .container .right");
let content1 = document.querySelector("#page5 .container .left .bottom .p");

heading1.addEventListener("click", function () {
    content1.textContent = "Our team works with our clients to refine an idea and concept into an executable design. We create a final design that encompasses the brand narrative to bring stories to life and provide end-to-end design solutions from concept, design, and architectural drawings to 3D renderings."
    heading1.style.color = "white";
    heading3.style.color = "rgba(255, 255, 255, 0.411)";
    heading2.style.color = "rgba(255, 255, 255, 0.411)";

    heading1.style.marginLeft = "-25px";
    heading2.style.marginLeft = "5px";
    heading3.style.marginLeft = "5px";
    let image=heading1.getAttribute("data-image");
    rightbox.style.backgroundImage = `url(${image})`;
})
heading2.addEventListener("click", function () {
    content1.textContent = "Once we have a design, our production team takes the lead in bringing it to life. We manage all stages of the project, from build specifications and technical drawings to site surveys, vendor management, and 2D & 3D production. We have an extensive network of partners to meet each unique design and project need."
    heading2.style.color = "white";
    heading1.style.color = "rgba(255, 255, 255, 0.411)";
    heading3.style.color = "rgba(255, 255, 255, 0.411)";

    heading2.style.marginLeft = "-25px";
    heading1.style.marginLeft = "5px";
    heading3.style.marginLeft = "5px";
    let image=heading2.getAttribute("data-image");
    rightbox.style.backgroundImage = `url(${image})`;

})
heading3.addEventListener("click", function () {
    content1.textContent = "We're with you every step of the way, from the project initiation to launch day. Our production and design teams are onsite to direct and guide the process down to the last point of completion, ensuring success across the built space and experience."
    heading3.style.color = "white";
    heading1.style.color = "rgba(255, 255, 255, 0.411)";
    heading2.style.color = "rgba(255, 255, 255, 0.411)";
    heading3.style.marginLeft = "-25px";
    heading2.style.marginLeft = "5px";
    heading1.style.marginLeft = "5px";
    let image=heading3.getAttribute("data-image");
    rightbox.style.backgroundImage = `url(${image})`;
})
}
all_project_container();



const page7 = document.querySelector("#page7");

let isDragging = false;
let startX = 0;
let startScroll = 0;

page7.onmousedown = (e) => {
  isDragging = true;
  startX = e.pageX;
  startScroll = page7.scrollLeft;
};

page7.onmouseup = page7.onmouseleave = () => {
  isDragging = false;
};

page7.onmousemove = (e) => {
  if (!isDragging) return;
  page7.scrollLeft = startScroll - (e.pageX - startX);
};
