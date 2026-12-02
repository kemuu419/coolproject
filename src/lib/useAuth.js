import { ref, onMounted, onUnmounted } from "vue";
import { supabase } from "./supabase"

const user = ref(null)
const loading = ref(false)

export function useAuth() {
    const initAuth = async () => {
        loading.value = true
        const { data: { session } } = await supabase.auth.getSession()
        user.value = session?.user ?? null
        loading.value = false

        const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
            user.value = session?.user ?? null
            loading.value = false
        })

        return subscription
    }

    return {
        user,
        loading,
        initAuth
    }
}