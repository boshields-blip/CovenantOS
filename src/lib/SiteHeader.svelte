<script>
  import { withBase } from '$lib/paths';
  import { site, nav } from '$lib/site';
</script>

<header class="sticky top-0 z-10 border-b border-ochre/20 bg-parchment/95 backdrop-blur-sm">
  <div class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-3">
    <a
      href={withBase('/')}
      class="font-serif-display text-lg font-bold text-charcoal no-underline transition-colors hover:text-ochre"
    >
      {site.name}
    </a>
    <nav class="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
      {#each nav as item}
        <a
          href={withBase(item.href)}
          class="text-slate-covenant no-underline transition-colors hover:text-charcoal"
        >
          {item.label}
        </a>
      {/each}
    </nav>
  </div>
</header>
