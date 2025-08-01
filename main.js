document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const level = params.get('level');

    if (level && document.getElementById('level-title')) {
        loadLevelPage(level);
    }
});

async function loadLevelPage(level) {
    const levelTitle = document.getElementById('level-title');
    const chaptersList = document.getElementById('chapters-list');
    const levelNameForDisplay = level.replace(/_/g, ' ').replace('bac', 'Bac');
    levelTitle.textContent = `Cours pour ${levelNameForDisplay}`;

    const levelPath = level.replace(/_/g, ' ');

    try {
        const response = await fetch(`docs/${levelPath}/chapters.json`);
        if (!response.ok) throw new Error('chapters.json not found');
        
        const data = await response.json();
        const chapters = data.chapters;

        if (chapters && chapters.length > 0) {
            const list = document.createElement('div');
            list.className = 'list-group';
            chapters.forEach(chapter => {
                const button = document.createElement('button');
                button.className = 'list-group-item list-group-item-action';
                button.textContent = chapter;
                button.onclick = () => showChapterContent(levelPath, chapter);
                list.appendChild(button);
            });
            chaptersList.innerHTML = '';
            chaptersList.appendChild(list);
        } else {
            chaptersList.innerHTML = '<p>Aucun chapitre trouvé pour ce niveau.</p>';
        }
    } catch (error) {
        console.error('Error fetching chapters:', error);
        chaptersList.innerHTML = '<p>Impossible de charger la liste des chapitres.</p>';
    }
}

async function showChapterContent(level, chapter) {
    const courseContentDiv = document.getElementById('course-content');
    const contentTabs = document.getElementById('content-tabs');
    const contentTabsContent = document.getElementById('content-tabs-content');
    const levelPath = level;

    const files = ['cours.md', 'exercices.md'];
    contentTabs.innerHTML = '';
    contentTabsContent.innerHTML = '';

    const tabButtons = [];
    const tabPanes = [];

    // Create and load all tabs and panes
    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const name = file.replace('.md', '');
        const isActive = i === 0;

        const tabButton = document.createElement('button');
        tabButton.className = `nav-link ${isActive ? 'active' : ''}`;
        tabButton.textContent = name.charAt(0).toUpperCase() + name.slice(1);
        contentTabs.appendChild(tabButton);
        tabButtons.push(tabButton);

        const tabPane = document.createElement('div');
        tabPane.className = `tab-pane fade ${isActive ? 'show active' : ''}`;
        contentTabsContent.appendChild(tabPane);
        tabPanes.push(tabPane);

        try {
            const response = await fetch(`docs/${levelPath}/${chapter}/${file}`);
            if (!response.ok) throw new Error('File not found');
            const markdown = await response.text();
            renderMarkdownWithMath(markdown, tabPane);
        } catch (error) {
            tabPane.innerHTML = `<p>Contenu non disponible.</p>`;
        }
    }

    // Add a dedicated click listener to each button
    tabButtons.forEach((button, index) => {
        button.addEventListener('click', () => {
            // Deactivate all tabs and panes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('show', 'active'));

            // Activate the clicked tab and its corresponding pane
            button.classList.add('active');
            tabPanes[index].classList.add('show', 'active');
        });
    });

    courseContentDiv.style.display = 'block';
}

// MathJax and Markdown integration
function renderMarkdownWithMath(markdown, targetElement) {
    // 1. First, protect math expressions
    const mathExpressions = [];
    let protectedText = markdown
        // Protect block math ($$...$$)
        .replace(/\$\$([\s\S]*?)\$\$/g, (match, math) => {
            const id = mathExpressions.length;
            mathExpressions.push({ math, display: true });
            return `MATH_BLOCK_${id}`;
        })
        // Protect inline math ($...$)
        .replace(/(^|[^\\])\$([^$\n]+?)\$/g, (match, prefix, math) => {
            const id = mathExpressions.length;
            mathExpressions.push({ math, display: false });
            return `${prefix}MATH_INLINE_${id}`;
        });

    // 2. Process markdown
    let html = marked.parse(protectedText);

    // 3. Restore math expressions with proper delimiters
    html = html.replace(/MATH_BLOCK_(\d+)/g, (match, id) => {
        return `\\[${mathExpressions[id].math}\\]`;
    }).replace(/MATH_INLINE_(\d+)/g, (match, id) => {
        return `\\(${mathExpressions[id].math}\\)`;
    });

    // 4. Update the DOM
    if (targetElement) {
        targetElement.innerHTML = html;
        // 5. Tell MathJax to render the math
        if (window.MathJax) {
            window.MathJax.typesetPromise([targetElement]);
        }
    }

    return html;
}
