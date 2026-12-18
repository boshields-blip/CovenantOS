<script>
  import { withBase } from '$lib/paths';
  import { site } from '$lib/site';
  import SiteHeader from '$lib/SiteHeader.svelte';
  import SiteFooter from '$lib/SiteFooter.svelte';

  export let title = '';
  export let module = '';
  export let moduleHref = '/';
  export let prevHref = '';
  export let prevLabel = '';
  export let nextHref = '';
  export let nextLabel = '';
  export let homeHref = '/';
  export let homeLabel = `${site.name} Home`;

  $: resolvedModuleHref = withBase(moduleHref);
  $: resolvedPrevHref = withBase(prevHref);
  $: resolvedNextHref = withBase(nextHref);
  $: resolvedHomeHref = withBase(homeHref);
</script>

<svelte:head>
  <title>{title} | {site.name}</title>
</svelte:head>

<div class="min-h-screen bg-parchment text-charcoal">
  <SiteHeader />

  <div class="mx-auto max-w-3xl px-6 pt-6 text-sm text-slate-covenant">
    <a href={resolvedModuleHref} class="no-underline transition-colors hover:text-charcoal">{module}</a>
    <span class="text-ochre/60">›</span>
    <span class="text-charcoal">{title}</span>
  </div>

  <main class="mx-auto max-w-3xl px-6 py-8">
    <article class="prose-covenant">
      <slot />
    </article>

    {#if prevHref || nextHref || homeHref}
      <nav class="mt-16 flex items-center justify-between border-t border-ochre/20 pt-8">
        {#if resolvedPrevHref}
          <a href={resolvedPrevHref} class="group flex flex-col no-underline">
            <span class="text-xs text-slate-covenant">← Previous</span>
            <span
              class="text-sm font-semibold text-charcoal transition-colors group-hover:text-ochre"
            >
              {prevLabel}
            </span>
          </a>
        {:else}
          <div></div>
        {/if}

        {#if resolvedNextHref}
          <a href={resolvedNextHref} class="group flex flex-col items-end no-underline">
            <span class="text-xs text-slate-covenant">Next →</span>
            <span
              class="text-sm font-semibold text-charcoal transition-colors group-hover:text-ochre"
            >
              {nextLabel}
            </span>
          </a>
        {:else if resolvedHomeHref}
          <a href={resolvedHomeHref} class="group flex flex-col items-end no-underline">
            <span class="text-xs text-slate-covenant">Return Home</span>
            <span
              class="text-sm font-semibold text-charcoal transition-colors group-hover:text-ochre"
            >
              {homeLabel}
            </span>
          </a>
        {/if}
      </nav>
    {/if}
  </main>

  <SiteFooter />
</div>
