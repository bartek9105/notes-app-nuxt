import { useEventListener } from "@vueuse/core";

function getAuthErrorMessage(code: unknown) {
  if (!code) return "";
  if (code === "access_denied")
    return "Sign-in was cancelled. Try again when you’re ready.";
  return "We couldn’t sign you in. Please try again.";
}

export function useAuth() {
  const supabase = useSupabaseClient();
  const { origin } = useRequestURL();
  const route = useRoute();

  const isLoading = ref(false);
  const errorMessage = ref(getAuthErrorMessage(route.query.error));

  async function signInWithGoogle() {
    isLoading.value = true;
    errorMessage.value = "";

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${origin}/confirm` },
    });

    if (error) {
      errorMessage.value = getAuthErrorMessage("unknown");
      isLoading.value = false;
    }
  }

  useEventListener("pageshow", (event) => {
    if (event.persisted) isLoading.value = false;
  });

  return {
    signInWithGoogle,
    isLoading,
    errorMessage,
  };
}
