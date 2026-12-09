"use strict";

loadPhotos();

function loadPhotos() {
    const menPhotos = buildPortraitList("men", 100, "Uomo");
    const womenPhotos = buildPortraitList("women", 100, "Donna");

    renderGroup(menPhotos, gridMen, countMen);
    renderGroup(womenPhotos, gridWomen, countWomen);
}

function buildPortraitList(folder, maxIndex, categoryLabel) {
    const seenUrls = new Set();
    const list = [];

    for (let i = 0; i < maxIndex; i++) {
        const url = `https://randomuser.me/api/portraits/${folder}/${i}.jpg`;
        if (seenUrls.has(url)) continue;
        seenUrls.add(url);

        list.push({
            label: `${categoryLabel} #${i}`,
            category: categoryLabel,
            url
        });
    }

    return list;
}

function renderGroup(list, container, counterEl) {
    container.innerHTML = "";
    counterEl.textContent = list.length;

    for (const photo of list) {
        const item = document.createElement("div");
        item.className = "photo-item";

        const img = document.createElement("img");
        img.className = "photo-thumb";
        img.src = photo.url;
        img.alt = photo.label;
        img.loading = "lazy";

        const caption = document.createElement("span");
        caption.className = "photo-caption";
        caption.textContent = photo.label;

        item.append(img, caption);
        container.append(item);
    }
}
