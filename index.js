const tabs = document.getElementById("tab-Wrapper").children;
const tabsContent = document.querySelectorAll("p");

console.log(tabsContent);

for (let index = 0; index < 4; index++) {
    tabs[index].addEventListener("click", event => {
        const tabId = index;
        tabsContent.forEach(element => element.classList.add("hidden"));
        tabsContent[tabId].classList.remove("hidden");
        for (let index2 = 0; index2 < 4; index2++) {
            tabs[index2].classList.add("inactive");
            tabs[index2].classList.remove("active");
        }
        tabs[tabId].classList.remove("inactive");
        tabs[tabId].classList.add("active");
    });
}
