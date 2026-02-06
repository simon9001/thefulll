const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyIDF-OiuI6BEEYkInrJ4gaX2EttJk407fKPEkY0vgCZv5MJqYP3NURylMS5k_koT7poA/exec';
const CLOUDINARY_CLOUD_NAME = 'dfhzcvbof';
const CLOUDINARY_PRESET = 'Csrrentalsystem';

let currentTab = 'info';
let memorialData = { gallery: [], lifeStory: [], funeralProgram: [], hymns: [], familyTributes: [], memorialInfo: [] };
let adminPasscode = '';

document.addEventListener('DOMContentLoaded', () => {
    const loginPass = document.getElementById('adminPasscode');
    loginPass.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') checkAuth();
    });

    document.getElementById('imageInput').addEventListener('change', (e) => handleLocalFileUpload(e, 'gallery'));
    document.getElementById('heroInput').addEventListener('change', (e) => handleLocalFileUpload(e, 'hero'));
});

async function checkAuth() {
    const pass = document.getElementById('adminPasscode').value;
    if (pass === '1234') {
        adminPasscode = pass;
        document.getElementById('loginOverlay').style.display = 'none';
        document.getElementById('adminPanel').style.display = 'block';
        await fetchData();
        initCloudinary();
    } else {
        alert('Invalid Passcode');
    }
}

function logout() { location.reload(); }

async function fetchData() {
    try {
        const res = await fetch(`${SCRIPT_URL}?action=get_all_data`);
        memorialData = await res.json();
        renderActiveTab();
    } catch (e) {
        console.error('Fetch error:', e);
    }
}

function showTab(tab) {
    currentTab = tab;
    document.querySelectorAll('.tab-nav .tab-btn').forEach(b => {
        b.classList.remove('active');
        const btnTab = b.getAttribute('onclick').match(/'([^']+)'/)[1];
        if (btnTab === tab) b.classList.add('active');
    });
    renderActiveTab();
}

function renderActiveTab() {
    const infoSection = document.getElementById('infoTab');
    const gallerySection = document.getElementById('galleryTab');
    const genericSection = document.getElementById('genericTab');

    infoSection.style.display = 'none';
    gallerySection.style.display = 'none';
    genericSection.style.display = 'none';

    if (currentTab === 'info') {
        infoSection.style.display = 'block';
        renderMemorialInfo();
    } else if (currentTab === 'gallery') {
        gallerySection.style.display = 'block';
        renderGallery();
    } else {
        genericSection.style.display = 'block';
        renderGenericTab();
    }
}

function renderMemorialInfo() {
    const info = memorialData.memorialInfo || [];
    const name = (info.find(i => i.key === 'name') || {}).value || '';
    const subtitle = (info.find(i => i.key === 'subtitle') || {}).value || '';
    const hero = (info.find(i => i.key === 'hero_image') || {}).value || '';

    document.getElementById('infoName').value = name;
    document.getElementById('infoSubtitle').value = subtitle;
    document.getElementById('infoHero').value = hero;
}

async function saveMemorialInfo() {
    const name = document.getElementById('infoName').value;
    const subtitle = document.getElementById('infoSubtitle').value;
    const hero = document.getElementById('infoHero').value;

    const data = [
        { key: 'hero_image', value: hero },
        { key: 'name', value: name },
        { key: 'subtitle', value: subtitle }
    ];

    const btn = document.querySelector('#infoTab .btn');
    const originalText = btn.innerText;
    btn.innerText = 'Saving...';
    btn.disabled = true;

    try {
        await syncToSheets('MemorialInfo', data);
        memorialData.memorialInfo = data;
        alert('Memorial Info updated successfully!');
    } catch (e) {
        alert('Failed to save: ' + e.message);
    } finally {
        btn.innerText = originalText;
        btn.disabled = false;
    }
}

function pickFromGallery() {
    const images = memorialData.gallery || [];
    if (images.length === 0) return alert('No images in gallery yet');

    const wrapper = document.createElement('div');
    wrapper.style = "position:fixed; inset:0; background:rgba(0,0,0,0.8); z-index:9999; overflow-y:auto; padding:40px;";
    wrapper.innerHTML = `
        <div class="admin-card" style="max-width:800px; margin:0 auto;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
                <h3>Pick Hero Image</h3>
                <button class="btn ghost" onclick="this.parentElement.parentElement.parentElement.remove()">Close</button>
            </div>
            <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(150px, 1fr)); gap:15px;">
                ${images.map(img => `
                    <div style="cursor:pointer; border:2px solid transparent; border-radius:8px; overflow:hidden;" onclick="selectHero('${img.imageurl}')">
                        <img src="${img.imageurl}" style="width:100%; height:100px; object-fit:cover;">
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    document.body.appendChild(wrapper);

    window.selectHero = (url) => {
        document.getElementById('infoHero').value = url;
        wrapper.remove();
    };
}

// --- Cloudinary Upload Widget ---
let myWidget;
function initCloudinary() {
    if (typeof cloudinary === 'undefined') return;
    myWidget = cloudinary.createUploadWidget({
        cloudName: CLOUDINARY_CLOUD_NAME,
        uploadPreset: CLOUDINARY_PRESET
    }, (error, result) => {
        if (!error && result && result.event === "success") {
            addToGallery(result.info.secure_url);
        }
    });

    document.getElementById("upload_widget").onclick = () => myWidget.open();
}

async function addToGallery(url) {
    const caption = document.getElementById('galleryCaption').value || 'Memorial Image';
    const newImg = {
        id: Date.now().toString(),
        imageurl: url,
        caption: caption,
        date: new Date().toLocaleDateString()
    };

    memorialData.gallery = memorialData.gallery || [];
    memorialData.gallery.push(newImg);
    await syncToSheets('Gallery', memorialData.gallery);
    renderGallery();
}

// --- Sync Logic ---
async function syncToSheets(sheetName, dataArray) {
    if (!dataArray || dataArray.length === 0) return { success: true };
    const headers = Object.keys(dataArray[0]);
    const values = [headers, ...dataArray.map(obj => headers.map(h => obj[h]))];

    const formData = new URLSearchParams();
    formData.append('action', 'update_content');
    formData.append('passcode', adminPasscode);
    formData.append('sheetName', sheetName);
    formData.append('data', JSON.stringify(values));

    const res = await fetch(SCRIPT_URL, { method: 'POST', body: formData });
    return await res.json();
}

// --- Local File Upload Handler ---
async function handleLocalFileUpload(e, mode) {
    const file = e.target.files[0];
    if (!file) return;

    const statusId = mode === 'hero' ? 'heroStatus' : 'fileStatus';
    const status = document.getElementById(statusId);
    if (status) status.innerText = "⏳ Uploading '" + file.name + "'...";

    try {
        const url = await uploadToCloudinary(file);
        if (url) {
            if (status) status.innerText = "✅ Upload complete!";

            if (mode === 'hero') {
                document.getElementById('infoHero').value = url;
            }

            // Always add to gallery
            await addToGallery(url);
            e.target.value = ''; // Reset input
        } else {
            if (status) status.innerText = "❌ Upload failed.";
        }
    } catch (err) {
        console.error(err);
        if (status) status.innerText = "❌ Error: " + err.message;
    }
}

async function uploadToCloudinary(file) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', CLOUDINARY_PRESET);

    const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, {
        method: 'POST',
        body: formData
    });

    if (res.ok) {
        const data = await res.json();
        return data.secure_url;
    }
    return null;
}

// --- Tab Renderers ---
function renderGallery() {
    const tbody = document.querySelector('#galleryTable tbody');
    const images = memorialData.gallery || [];
    tbody.innerHTML = images.map((img, idx) => `
        <tr>
            <td><img src="${img.imageurl}" class="img-preview"></td>
            <td>${img.caption}</td>
            <td>${img.date}</td>
            <td><button class="btn ghost" onclick="deleteItem('gallery', ${idx})">Delete</button></td>
        </tr>
    `).join('');
}

function renderGenericTab() {
    const config = {
        lifestory: { title: 'Life Story', fields: ['SectionTitle', 'Content', 'Order'], key: 'lifeStory' },
        funeralprogram: { title: 'Funeral Program', fields: ['Time', 'Activity', 'Details'], key: 'funeralProgram' },
        hymns: { title: 'Hymns', fields: ['Title', 'Lyrics', 'PageNumber'], key: 'hymns' },
        familytributes: { title: 'Family Tributes', fields: ['Relation', 'Message'], key: 'familyTributes' }
    }[currentTab];

    document.getElementById('tabTitle').innerText = `Edit ${config.title}`;
    const form = document.getElementById('tabForm');
    form.innerHTML = config.fields.map(f => `
        <div style="margin-bottom: 10px;">
            <label>${f}</label>
            ${f === 'Content' || f === 'Lyrics' || f === 'Details' ?
            `<textarea id="field_${f}" placeholder="${f}" style="height:100px;"></textarea>` :
            `<input type="text" id="field_${f}" placeholder="${f}">`}
        </div>
    `).join('') + `<button class="btn" onclick="addItem('${currentTab}')">Add Item</button>`;

    const list = document.getElementById('tabList');
    const data = memorialData[config.key] || [];
    list.innerHTML = `
        <table class="data-table">
            <thead><tr>${config.fields.map(f => `<th>${f}</th>`).join('')}<th>Action</th></tr></thead>
            <tbody>
                ${data.map((item, idx) => `
                    <tr>
                        ${config.fields.map(f => `<td>${item[f.toLowerCase()] || ''}</td>`).join('')}
                        <td><button class="btn ghost" onclick="deleteItem('${currentTab}', ${idx})">Delete</button></td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

async function addItem(tab) {
    const config = {
        lifestory: { fields: ['SectionTitle', 'Content', 'Order'], key: 'lifeStory' },
        funeralprogram: { fields: ['Time', 'Activity', 'Details'], key: 'funeralProgram' },
        hymns: { fields: ['Title', 'Lyrics', 'PageNumber'], key: 'hymns' },
        familytributes: { fields: ['Relation', 'Message'], key: 'familyTributes' }
    }[tab];

    const newItem = {};
    config.fields.forEach(f => {
        newItem[f.toLowerCase()] = document.getElementById(`field_${f}`).value;
    });

    const dataKey = config.key;
    memorialData[dataKey] = memorialData[dataKey] || [];
    memorialData[dataKey].push(newItem);

    // Sort logic for lifeStory
    if (dataKey === 'lifeStory') memorialData[dataKey].sort((a, b) => a.order - b.order);

    await syncToSheets(getMappedName(tab), memorialData[dataKey]);
    renderActiveTab();
}

async function deleteItem(tab, index) {
    if (!confirm('Are you sure?')) return;
    const config = {
        lifestory: 'lifeStory',
        funeralprogram: 'funeralProgram',
        hymns: 'hymns',
        gallery: 'gallery',
        familytributes: 'familyTributes'
    }[tab];

    memorialData[config].splice(index, 1);
    await syncToSheets(getMappedName(tab), memorialData[config]);
    renderActiveTab();
}

function getMappedName(tab) {
    return {
        lifestory: 'LifeStory',
        funeralprogram: 'FuneralProgram',
        hymns: 'Hymns',
        gallery: 'Gallery',
        familytributes: 'FamilyTributes'
    }[tab];
}
