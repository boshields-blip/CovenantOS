<script>
  import { withBase } from '$lib/paths';
  import { getPosts, formatDate } from '$lib/writing';
  import ContentLayout from '$lib/ContentLayout.svelte';
  import NewsletterSignup from '$lib/NewsletterSignup.svelte';

  const posts = getPosts();
</script>

<ContentLayout title="Writing" module="Aletheia Study Center" moduleHref="/" homeHref="">
  <h1>Writing</h1>
  <p>
    Shorter pieces on how to think and live more covenantally as a follower of Jesus. Each one
    points to a page in <a href={withBase('/atlas')}>The Atlas</a> if you want to go deeper.
  </p>

  {#if posts.length}
    <ul class="not-prose mt-8 space-y-8">
      {#each posts as post}
        <li>
          <a href={withBase(`/writing/${post.slug}`)} class="no-underline">
            <span class="font-serif-display text-2xl font-semibold text-charcoal hover:text-ochre">
              {post.title}
            </span>
          </a>
          {#if post.draft}<span class="ml-2 text-sm font-semibold text-ochre">DRAFT, hidden on the live site</span>{/if}
          <p class="text-sm text-slate-covenant">{formatDate(post.date)}</p>
          {#if post.summary}<p class="mt-1">{post.summary}</p>{/if}
        </li>
      {/each}
    </ul>
  {:else}
    <p class="mt-8 text-slate-covenant">The first pieces are on their way.</p>
  {/if}

  <div class="mt-12"><NewsletterSignup /></div>
  <p class="mt-6 text-sm"><a href={withBase('/writing/rss.xml')}>Subscribe by RSS</a></p>
</ContentLayout>
