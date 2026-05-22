// 1. مصفوفة النصوص الخاصة بالـ Home Section
const backgroundText = [
    "Bold Leather Jackets for<br>the Fearless Few",
    "Stylish Hoodies for the<br>Modern People",
    "Raw Denim Jeans for the<br>Unapologetic Souls"    
];

const mainTitle = document.getElementById("mainTitle");
let textIndex = 0;

// تعيين النص الأول فوراً عند تحميل الصفحة لكي لا تظهر الشاشة فارغة
mainTitle.innerHTML = backgroundText[0];

function changeText() {
    // إخفاء النص الحالي بسلاسة
    mainTitle.style.opacity = "0";
    
    setTimeout(() => {
        // الانتقال للنص التالي في المصفوفة
        textIndex = (textIndex + 1) % backgroundText.length;
        mainTitle.innerHTML = backgroundText[textIndex];
        // إظهار النص الجديد
        mainTitle.style.opacity = "1";
    }, 500); // الانتظار 500 مللي ثانية حتى يكتمل تأثير الإخفاء
}

// تشغيل دالة التغيير الدوري كل 15 ثانية (وليس فوراً عند الإقلاع لأننا وضعنا النص الأول بالفعل)
setInterval(changeText, 15000);


// 2. تفعيل وإغلاق صندوق البحث (Search Bar)
const searchContainer = document.getElementById("searchContainer");
const searchInput = document.querySelector(".search-input");
const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", (e) => {
    e.preventDefault();
    searchContainer.classList.toggle("active");
    if (searchContainer.classList.contains("active")) {
        searchInput.focus();
    } else {
        searchInput.value = "";
    }
});


// 3. تنقل الصفوف وتغيير كلاس النشط (Active Class) في أقسام المتجر
const currActLink = document.querySelectorAll('.shop-sub-navbar ul li a');
currActLink.forEach((element) => {
    element.addEventListener("click", (e) => {
        e.preventDefault();
        // إزالة الكلاس من الجميع أولاً
        currActLink.forEach(link => {
            link.classList.remove('acv');
            link.classList.remove('active'); // لإزالة أي تداخل بين التسميات
        });
        // إضافة الكلاس للعنصر الذي تم الضغط عليه حالياً
        e.currentTarget.classList.add('acv');
    });
});