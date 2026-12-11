<template>
  <nav
    class="flex px-8 py-4 bg-white items-center w-full flex-col gap-y-4 md:flex-row"
  >
    <img src="/logo.svg" alt="logo" />
    <SearchForm />
    <CurrencySelect class="ml-4" />
    <LanguageSelect class="ml-4" />
    <AuthUserMenu class="ml-4" />
  </nav>
</template>
