const container = document.querySelector("#articles_container");
const publishBtn = document.querySelector("#publish_btn");

window.onload = function() {
    const savedArticles = localStorage.getItem("all_html_articles");
    if (savedArticles) {
        container.innerHTML = savedArticles;
    }
};

function val() {
    let inputElement = document.querySelector("#title");
    let textAreaElement = document.querySelector("#textarea");

    let input = inputElement.value;
    let textArea = textAreaElement.value;

    if (input.trim() === "" || textArea.trim() === "") {
        alert("برجاء ملء الحقول أولاً");
        return;
    }

    let now = new Date();
    let timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    let dateStr = now.toLocaleDateString('en-GB');

    let newArticleHTML = `
        <div class="post-card">
            <h1>${input}</h1>
            <p>${textArea}</p>
            <div style="text-align: right; margin-top: 15px; border-top: 1px dashed #eee; padding-top: 10px;">
                <span style="color: #777; font-size: 13px; font-weight: 500; display: inline-block; direction: rtl;">نشر في:</span>
                <span style="color: #777; font-size: 13px; font-weight: 500; display: inline-block; direction: ltr; unicode-bidi: isolate;">${dateStr} | ${timeStr}</span>
            </div>
        </div>
    `;

    container.innerHTML = newArticleHTML + container.innerHTML;
    localStorage.setItem("all_html_articles", container.innerHTML);

    inputElement.value = "";
    textAreaElement.value = "";
}

function clearAllArticles() {
    if (confirm("هل أنتِ متأكدة من رغبتكِ في مسح جميع المقالات?")) {
        container.innerHTML = "";
        localStorage.removeItem("all_html_articles");
    }
}

publishBtn.addEventListener("click", val);
document.querySelector("#clear_btn").addEventListener("click", clearAllArticles);
