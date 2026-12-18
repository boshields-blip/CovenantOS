<script>
  import { withBase } from '$lib/paths';
  import { formatDate } from '$lib/writing';
  import ContentLayout from '$lib/ContentLayout.svelte';
  import NewsletterSignup from '$lib/NewsletterSignup.svelte';

  export let data;
  $: post = data.post;
</script>

<ContentLayout
  title={post.title}
  module="Writing"
  moduleHref="/writing"
  prevHref="/writing"
  prevLabel="All writing"
  homeHref=""
>
  <p class="text-sm text-slate-covenant">{formatDate(post.date)}</p>
  <h1>{post.title}</h1>
  <svelte:component this={post.component} />

  {#if post.deeper && post.deeper.length}
    <div class="reflective-prompt not-prose mt-10">
      <p class="font-serif-display text-lg font-semibold text-charcoal">Go deeper</p>
      <ul class="mt-2 space-y-1">
        {#each post.deeper as d}
          <li><a href={withBase(d.href)}>{d.label}</a></li>
        {/each}
      </ul>
    </div>
  {/if}

  <div class="mt-10"><NewsletterSignup /></div>
</ContentLayout>
