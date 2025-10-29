const loadPhone = async (searchText = '13', isShowAll) => {
    const res = await fetch(`https://openapi.programming-hero.com/api/phones?search=${searchText}`);
    const data = await res.json();
    const phones = data.data;
    displayPhones(phones, isShowAll);
}

const displayPhones = (phones, isShowAll) => {
    // 1. jekhane amra boshabo
    const phoneContainer = document.getElementById('phone-container');
    // clear phone container before adding new cards
    phoneContainer.textContent = '';
    // console.log(phones.length);
    // show-all-button if the phone getter than 12 then see the show all button otherwise don't show the show all button
    const showAllButton = document.getElementById('show-all-button')
    if (phones.length > 12 && !isShowAll) {
        showAllButton.classList.remove('hidden')
    }
    else {
        showAllButton.classList.add('hidden');
    }

    // display only 12 phones if not show All
    if (!isShowAll) {
        phones = phones.slice(0, 12);
    }

    phones.forEach(phone => {
        // console.log(phone);
        // 2. create a div
        const phoneCard = document.createElement('div');
        phoneCard.classList = `card bg-gray-100 p-4 shadow-sm`;
        // 3. set inner html
        phoneCard.innerHTML = `
            <figure>
            <img src="${phone.image}"
                alt="Shoes" />
            </figure>
            <div class="card-body">
            <h2 class="card-title">${phone.phone_name}</h2>
            <p>A card component has a figure, a body part, and inside body there are title and actions parts
            </p>
            <div class="card-actions justify-center">
                <button onclick="handleShowDetail('${phone.slug}')" class="btn btn-accent">Show Details</button>

            </div>
            </div>
        `;
        // 4. append child
        phoneContainer.appendChild(phoneCard);
    })
    toggleLoadingSpinner(false);
}

// 
const handleShowDetail = async (id) => {
    // console.log("Button is clicked", id)
    // load single phone data
    const res = await fetch(`https://openapi.programming-hero.com/api/phone/${id}`);
    const data = await res.json();
    const phone = data.data;
    showPhoneDetails(phone);
}

const showPhoneDetails = (phone) => {
    console.log(phone);
    const phoneName = document.getElementById('show-detail-phone-name');
    phoneName.innerText = phone.name;

    const showDetailContainer = document.getElementById('show-Detail-Container');

    showDetailContainer.innerHTML = `
        <img src="${phone.image}" alt="">
        <p><span>Storage: </span>${phone?.mainFeatures?.storage}</p>
        <p><span>GPS: </span>${phone?.others?.GPS || "No Gps available"}</p>
        <p><span>Release Date: ${phone?.releaseDate}</span></p>
    `

    // show the modal
    show_details_modal.showModal();
}

// handle search button
const handleSearch = (isShowAll) => {
    toggleLoadingSpinner(true);
    const searchField = document.getElementById('search-field');
    const searchText = searchField.value;
    console.log(searchText);
    loadPhone(searchText, isShowAll);
}

const toggleLoadingSpinner = (isLoading) => {
    const loaddingSpinner = document.getElementById('loadding-spinner');
    if (isLoading) {
        loaddingSpinner.classList.remove('hidden');
    }
    else {
        loaddingSpinner.classList.add('hidden');
    }
}

const handleShowAll = () => {
    handleSearch(true);

}
loadPhone();