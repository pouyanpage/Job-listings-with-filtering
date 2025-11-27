'use strict';

const btns = document.querySelectorAll('.items');
const filterArea = document.querySelector('.filter-area');
const activeBox = document.querySelector('.active-box');
const clearBtn = document.querySelector('.clear-btn');
const photoSnapBox = document.querySelector('.photo-snap');
const boxItems = document.querySelectorAll('.box-items');
let filters = [];

const photosnapfilters = ['Frontend', 'Senior', 'HTML', 'CSS', 'javascript'];
const manage = [];
const filterItems = {
    photosnap: ['Frontend', 'Senior', 'HTML', 'CSS', 'javascript'],
    manage: ['Fullstack', 'Mideweight', 'Python', 'React'],
    account: ['Frontend', 'Junior', 'React', 'Sass', 'JavaScript'],
    myhome: ['Frontend', 'Junior', 'CSS', 'JavaScript'],
    loopstudios: ['Fullstack', 'Mideweight', 'JavaScript', 'Sass', 'Ruby'],
    facelt: ['Backend', 'Junior', 'Ruby', 'RoR'],
    shortly: ['Frontend', 'Junior', 'HTML', 'Sass', 'JavaScript'],
    insure: ['Frontend', 'Junior', 'Vue', 'JavaScript', 'Sass'],
    eyecamco: ['Fullstack', 'Mideweight', 'JavaScript', 'Django', 'Python'],
    theairfiltercompany: ['Frontend', 'Junior', 'React', 'Sass', 'JavaScript'],
};

// box filter
const boxFiltered = function (items) {
    boxItems.forEach(box => {
        const boxName = box.querySelector('.box-title').textContent.toLowerCase().split(' ').join('').replace('.', '');
        if (items.every(item => filterItems[boxName].includes(item))) {
            box.classList.remove('hidden');
        } else {
            box.classList.add('hidden');
        };
    });
};

const activeArea = function () {
    filterArea.classList.remove('hidden');
};
const inActive = function () {
    filterArea.classList.add('hidden');
};
const showAll = function () {
    boxItems.forEach(box => box.classList.remove('hidden'));
    inActive();
};

// add title to box
btns.forEach(btn => {
    btn.addEventListener('click', function () {
        const html = `
            <div class="flex items-center rounded-sm overflow-hidden h-7">
                <span class="bg-bg-green text-green-primary py-1 px-1.5">${this.textContent}</span>
                <img class="close-btn bg-green-primary hover:bg-green-full p-2 cursor-pointer transition-all"
                src="./images/icon-remove.svg" alt="remove">
            </div>
                 `;
        activeArea();
        if (filters.includes(this.textContent)) return;
        activeBox.insertAdjacentHTML('beforeend', html);
        filters.push(this.textContent);
        boxFiltered(filters);
    });
});

// clear box
clearBtn.addEventListener('click', function () {
    activeBox.innerHTML = "";
    filters = [];
    showAll();
});

// close filter
activeBox.addEventListener('click', function (e) {
    if (!e.target.classList.contains('close-btn')) return;
    e.target.parentElement.remove();
    const filterName = e.target.previousElementSibling.textContent;
    console.log(filterName);
    const indexNum = filters.indexOf(filterName);
    filters.splice(indexNum, 1);
    // removeFiltered(filterName);
    if (filters.length === 0) {
        showAll()
    } else {
        boxFiltered(filters);
    };
});