function sayHello() {
    // نیشاندانی نامەیەکی شیرین لەناو وێبگەڕەکە
    alert("          بەساقەو بم دڵەکەم قن خڕ گیانن  ❤️✨");

    // ئەگەر ویستت دەقێکی ناو لاپەڕەکەش بگۆڕیت، دەتوانیت ئەمە بەکاربهێنیت:
    let messageArea = document.getElementById("message");
    if (messageArea) {
        messageArea.innerText = "تۆ جوانترین دیاری خودای بۆ من! 🌹";
    }

    // گۆڕینی ڕەنگی پاشبنەما بۆ کەمێک تۆختر کاتێک کلیک دەکات
    document.body.style.backgroundColor = "#ffc0cb";
}