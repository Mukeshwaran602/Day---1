// let title = document.createElement("h1")
// title.innerHTML="<i>Mukeshwaran</i>"
// document.body.append(title)

// Task

// const heading = document.createElement("h1")
// const heading1 = document.createElement("h1")
// const header = document.createElement("header")
// const navy = document.createElement("nav")
// const ul = document.createElement("ul")
// const first = document.createElement("li")
// const second = document.createElement("li")
// const third = document.createElement("li")
// const main = document.createElement("main")
// const section = document.createElement("section")

// heading.innerHTML="<i>Creating Multiple Element Session Task </i>"
// heading1.innerHTML="<i>Above all are created Dynamically</i>"
// first.innerText="About"
// second.innerText="Pricing"
// third.innerText="contact"

// heading.classList.add("text-center","text-blue-850 head","text-3xl")
// ul.classList.add("flex","justify-center","space-even","gap-9")
// first.classList.add("list-none","text-black","cursor-pointer")
// second.classList.add("list-none","text-black","cursor-pointer")
// third.classList.add("list-none","text-black","cursor-pointer")
// heading1.classList.add("text-center","text-orange-700 head","text-4xl")

// ul.append(first,second,third)
// navy.appendChild(ul)
// header.appendChild(navy)
// section.appendChild(heading1)
// main.appendChild(section)
// document.body.append(heading1,header,main)

const heading = document.createElement("h1");
const heading1 = document.createElement("h1");
const header = document.createElement("header");
const navigation = document.createElement("nav");
const order = document.createElement("ul");
const list1 = document.createElement("li");
const list2 = document.createElement("li");
const list3 = document.createElement("li");
const main = document.createElement("main");
const section = document.createElement("section");

heading.innerHTML = "<i>Creating Multiple Elements Session Task </i>";
heading1.innerHTML = "<i>Above all are created Dynamically</i>"
list1.innerHTML = "About";
list2.innerHTML = "Pricing";
list3.innerHTML = "Contact";

heading.classList.add("text-center","text-3xl","text-red-700");
heading1.classList.add("text-center","text-3xl","text-red-700");
order.classList.add("flex", "justify-center","space-evenly", "gap-8");
list1.classList.add("list-none","text-black","cursor-pointer");
list2.classList.add("list-none","text-black","cursor-pointer");
list3.classList.add("list-none","text-black","cursor-pointer");

order.append(list1,list2,list3);
navigation.appendChild(order);
header.appendChild(navigation);
section.appendChild(heading1);
main.appendChild(section);
document.body.append(heading,header,main);





