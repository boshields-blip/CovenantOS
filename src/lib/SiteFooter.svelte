<script>
  import { withBase } from '$lib/paths';
  import { site } from '$lib/site';
</script>

<footer class="mx-auto mt-16 max-w-3xl border-t border-ochre/20 px-6 py-8 text-center text-sm text-slate-covenant">
  <a href={withBase('/what-we-believe')} class="no-underline hover:text-charcoal">What I believe</a>
  <span class="mx-2 text-ochre/50">·</span>
  <a href={withBase('/about')} class="no-underline hover:text-charcoal">About</a>
  <span class="mx-2 text-ochre/50">·</span>
  <a href={withBase('/writing/rss.xml')} class="no-underline hover:text-charcoal">RSS</a>
  <p class="mt-3">
    {site.name}: {site.tagline.toLowerCase()}. The teaching on this site is Brandon O'Shields's own.
    There are no accounts and no comments.
  </p>
</footer>
