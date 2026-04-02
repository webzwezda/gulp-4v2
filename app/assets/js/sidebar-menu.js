document.querySelectorAll('[data-toggle-sidebar]').forEach(toggle => {
	toggle.addEventListener('click', () => {
		const sidebarID = toggle.dataset.toggleSidebar
		const sidebarElement = sidebarID
			? document.getElementById(sidebarID)
			: undefined
		const overlayElement = sidebarID
			? document.getElementById('sidebarOverlay1')
			: undefined

		if (!sidebarElement) return

		const sidebarState = sidebarElement.getAttribute('aria-hidden')
		const newState = sidebarState === 'true' ? 'false' : 'true'

		sidebarElement.setAttribute('aria-hidden', newState)
		if (overlayElement) overlayElement.setAttribute('aria-hidden', newState)
	})
})
