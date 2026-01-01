export function insertInlineImageLeft(source, destination, className, id) {
    // create an avatar using className = 'avatar', and create an icon
    // using className 'nav-icon'
    const inlineImage = createImage(source, className, id);

    destination.prepend(inlineImage);
}

export function createImage(source, className, id) {
    const inlineImage = document.createElement('img');
    inlineImage.src = source;
    inlineImage.classList.add(className);
    inlineImage.id = id;

    return inlineImage;
}

export function addSidebarListItem(source, content, id) {
    const sidebarListItem = createSidebarListItem(content);
    sidebarListItem.id = id;
    const navList = document.querySelector('.nav-list');
    navList.appendChild(sidebarListItem);

    insertInlineImageLeft(source, sidebarListItem, 'nav-icon', id);
    
}

export function createSidebarListItem(content='') {
    const sidebarListItem = document.createElement('li');
    sidebarListItem.classList.add('sidebar-item');
    const itemText = document.createElement('span');

    itemText.textContent = content;
    sidebarListItem.appendChild(itemText);
    
    return sidebarListItem;
}

export function addSidebarCollapseIcon(sidebar) {
    insertInlineImageLeft(sidebar, document.querySelector('.main-header'), 'icon', 'sidebar-collapse-icon');

    const sidebarCollapseIcon = document.getElementById('sidebar-collapse-icon');
    const sidebarElement = document.querySelector('.sidebar');

    sidebarCollapseIcon.title = 'Hide sidebar';
    sidebarCollapseIcon.alt = 'Toggle sidebar'; 

    sidebarCollapseIcon.addEventListener('click', () => {
        const isCollapsed = sidebarElement.classList.toggle('collapsed');

        document.body.style.gridTemplateColumns = isCollapsed ? '0px 1fr' : '260px 1fr';
        sidebarCollapseIcon.title = isCollapsed ? 'Show sidebar' : 'Hide sidebar';
    });
}