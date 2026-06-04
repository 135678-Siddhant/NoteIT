const tabs = document.querySelectorAll('.sem-tab');
const contents = document.querySelectorAll('.sem-contents');

tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
        // 1. Remove the active class from all tabs
        tabs.forEach(t => t.classList.remove('active'));
        
        // 2. Remove the active class from all semester content panels (hides them)
        contents.forEach(c => c.classList.remove('active'));

        // 3. Add the active class to the clicked tab to highlight it
        tab.classList.add('active');
        
        // 4. Add the active class to the corresponding content panel (shows it)
        contents[index].classList.add('active');
    });
});