document.addEventListener('alpine:init', () => {
	// 1. Проверяем, загружен ли SDK
	if (typeof supabase === 'undefined') {
		console.error('CRITICAL: supabase-sdk.js не загружен. Проверь путь в <head>.')
		return
	}

	// 2. Инициализируем клиент
	const sbUrl = 'https://bullrun.ru'

	// ВАЖНО: Замени значение ниже на НОВЫЙ SERVICE_ROLE_KEY или ANON_KEY из твоего .env
	// После смены JWT_SECRET старый ключ больше не работает!
	const sbKey =
		'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYW5vbiIsImlzcyI6InN1cGFiYXNlIn0.S88_k_U0Nl7yWjXq5p_jX8U0Nl7yWjXq5p_jX8U0Nl7'

	const sb = supabase.createClient(sbUrl, sbKey, {
		auth: {
			persistSession: true,
			autoRefreshToken: true,
			detectSessionInUrl: true,
		},
	})

	// 3. Регистрируем Alpine компонент
	Alpine.data('auth', () => ({
		isLoggedIn: false,
		user: null,
		isLoading: true,

		async init() {
			try {
				// Проверяем текущую сессию
				const { data: { session }, error } = await sb.auth.getSession()

				if (error) {
					// Если сессия битая (из-за смены секрета), принудительно разлогиниваем
					console.warn('Session invalid, clearing...', error.message)
					await sb.auth.signOut()
					this.updateUserState(null)
				} else {
					this.updateUserState(session)
				}

				// Слушаем изменения (вход/выход)
				sb.auth.onAuthStateChange((event, session) => {
					console.log('Auth Event:', event)
					this.updateUserState(session)

					if (event === 'SIGNED_IN') {
						// Чистим URL от хешей после логина
						const url = new URL(window.location.href)
						url.hash = ''
						window.history.replaceState(
							{},
							document.title,
							url.pathname + url.search
						)
					}
				})
			} catch (e) {
				console.error('Init Error:', e)
			} finally {
				this.isLoading = false
			}
		},

		updateUserState(session) {
			if (session && session.user) {
				this.isLoggedIn = true
				this.user = session.user
			} else {
				this.isLoggedIn = false
				this.user = null
			}
		},

		async login(provider) {
			const { error } = await sb.auth.signInWithOAuth({
				provider: provider,
				options: {
					redirectTo: window.location.origin + window.location.pathname,
				},
			})
			if (error) {
				console.error('Login Error:', error.message)
				alert('Ошибка входа: ' + error.message)
			}
		},

		async logout() {
			await sb.auth.signOut()
			this.isLoggedIn = false
			this.user = null
			// Полная очистка для надежности при смене конфигов
			window.localStorage.clear()
			window.location.reload()
		},
	}))
})
