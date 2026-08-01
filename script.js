// =========================
// TinyMCE Initialization
// =========================
const codeMirror = CodeMirror.fromTextArea(
document.getElementById("htmlCode"),
{

mode:"htmlmixed",

theme:"material",

lineNumbers:true,

lineWrapping:true

});

tinymce.init({
    selector: "#editor",
    height: 600,

    menubar: true,

    plugins: [
        "lists",
        "link",
        "image",
        "table",
        "code",
        "emoticons",
        "fullscreen",
        "preview"
    ],

    toolbar:
        "undo redo | blocks | bold italic underline | alignleft aligncenter alignright alignjustify | bullist numlist | link image table | code preview fullscreen",

    setup: function (editor) {

        editor.on("init", function () {

            const saved = localStorage.getItem("htmlCleaner");

            if (saved) {

                editor.setContent(saved);

                codeMirror.getValue() = saved;

                updateWordCount(saved);

            }

        });
        const preview=document.getElementById("preview");

function updatePreview(){

preview.srcdoc=codeMirror.getValue();

}
updatePreview();
codeMirror.on("change",function(){

const html=codeMirror.getValue();

tinymce.get("editor").setContent(html);

updatePreview();

});

        editor.on("keyup change", function () {

            const html = editor.getContent();

            codeMirror.getValue() = html;

            localStorage.setItem("htmlCleaner", html);

            updateWordCount(html);

        });

    }

});

// =========================
// Elements
// =========================

const htmlCode = document.getElementById("htmlCode");

const copyBtn = document.getElementById("copyBtn");

const downloadBtn = document.getElementById("downloadBtn");

const cleanBtn = document.getElementById("cleanBtn");

const clearBtn = document.getElementById("clearBtn");

const wordCount = document.getElementById("wordCount");

// =========================
// Source → Editor Sync
// =========================

htmlCode.addEventListener("input", function () {

    const editor = tinymce.get("editor");

    if (!editor) return;

    editor.setContent(this.value);

    localStorage.setItem("htmlCleaner", this.value);

    updateWordCount(this.value);

});

// =========================
// Copy HTML
// =========================

copyBtn.addEventListener("click", async function () {

    try {

        await navigator.clipboard.writeText(codeMirror.getValue());

        this.innerHTML = '<i class="fa-solid fa-check"></i> Copied';

        setTimeout(() => {

            this.innerHTML = '<i class="fa-solid fa-copy"></i> Copy';

        }, 1500);

    } catch {

        alert("Copy Failed");

    }

});

// =========================
// Download HTML
// =========================

downloadBtn.addEventListener("click", function () {

    const blob = new Blob([codeMirror.getValue()], {

        type: "text/html"

    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;

    a.download = "index.html";

    a.click();

    URL.revokeObjectURL(url);

});

// =========================
// Clean HTML
// =========================

cleanBtn.addEventListener("click", function () {

    let html = codeMirror.getValue();

    html = html.replace(/\s{2,}/g, " ");

    html = html.replace(/\n\s*\n/g, "\n");

    html = html.trim();

    codeMirror.getValue() = html;

    tinymce.get("editor").setContent(html);

    localStorage.setItem("htmlCleaner", html);

});

// =========================
// Clear
// =========================

clearBtn.addEventListener("click", function () {

    if (!confirm("Clear all content?")) return;

    codeMirror.getValue() = "";

    tinymce.get("editor").setContent("");

    wordCount.innerText = "0";

    localStorage.removeItem("htmlCleaner");

});

// =========================
// Word Counter
// =========================

function updateWordCount(html) {

    const text = html.replace(/<[^>]*>/g, " ");

    const words = text
        .trim()
        .split(/\s+/)
        .filter(word => word.length > 0);

    wordCount.innerText = words.length;

}