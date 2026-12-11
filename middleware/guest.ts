// Pages for signed-out users only (login, register): a signed-in user
// is sent to the index page instead.
export default defineNuxtRouteMiddleware(() => {
  const user = useSupabaseUser();

  if (user.value) {
    return navigateTo(useLocalePath()("index"));
  }
});
