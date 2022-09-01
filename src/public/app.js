const textInput = document.getElementById('textInput');
const charCount = document.getElementById('charCount');
const submitBtn = document.getElementById('submitBtn');
const resultsGrid = document.getElementById('results');
const tldrContent = document.getElementById('tldr-content');
const bulletsContent = document.getElementById('bullets-content');
const eli5Content = document.getElementById('eli5-content');

textInput.addEventListener('input', () => {
    const len = textInput.value.length;
    charCount.textContent = `${len} characters (Min: 50)`;
    if (len >= 50) {
        submitBtn.disabled = false;
        charCount.style.color = '#10b981';
    } else {
        submitBtn.disabled = true;
        charCount.style.color = '#ef4444';
    }
});

submitBtn.addEventListener('click', async () => {
    const text = textInput.value;
    if (text.length < 50) return;

    // Show skeletons
    resultsGrid.classList.remove('hidden');
    const skeletonHTML = '<div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div>';
    tldrContent.innerHTML = skeletonHTML;
    bulletsContent.innerHTML = skeletonHTML;
    eli5Content.innerHTML = skeletonHTML;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Summarizing...';

    try {
        const res = await fetch('/api/summarize', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text })
        });
        
        if(!res.ok) throw new Error('API Error');
        const data = await res.json();
        
        tldrContent.innerHTML = `<p>${data.tldr}</p>`;
        bulletsContent.innerHTML = `<p>${data.bullets.replace(/\n/g, '<br>')}</p>`;
        eli5Content.innerHTML = `<p>${data.eli5}</p>`;

    } catch(err) {
        alert('Failed to summarize text. Check console.');
        console.error(err);
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Summarize';
    }
});
