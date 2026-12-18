<script>
  import { withBase } from '$lib/paths';
  import { site } from '$lib/site';
  import { getPosts, formatDate } from '$lib/writing';
  import SiteHeader from '$lib/SiteHeader.svelte';
  import SiteFooter from '$lib/SiteFooter.svelte';
  import NewsletterSignup from '$lib/NewsletterSignup.svelte';

  const posts = getPosts().slice(0, 3);

  const paths = [
    {
      title: 'Read',
      text: 'Short pieces on how to think and live as followers of Jesus, one idea at a time.',
      href: '/writing'
    },
    {
      title: 'Walk',
      text: 'The Atlas is a slower path through Scripture, the household, and shared life.',
      href: '/atlas'
    },
    {
      title: 'Gather',
      text: 'Sit at a table with others, or come to the room at the front of our butcher shop.',
      href: '/gather'
    }
  ];
</script>

<svelte:head>
  <title>{site.name}: {site.tagline}</title>
</svelte:head>

<SiteHeader />

<main class="mx-auto max-w-3xl px-6 py-16">
  <h1 class="font-serif-display text-4xl font-bold leading-tight text-charcoal">{site.name}</h1>
  <p class="mt-2 text-xl italic text-slate-covenant">{site.tagline}</p>

  <p class="mt-8 text-lg leading-relaxed">
    I'm Brandon O'Shields. I'm a plumber and a farmer, and I teach on how to think and live more
    covenantally as a follower of Jesus. Covenantal means we live in bonds God has made: with him,
    with our households, and with our neighbors. The teaching is philosophical in places and
    practical always.
  </p>
  <p class="mt-4 text-base text-slate-covenant">
    The teaching on this site is mine and says what I believe. The Aletheia Study Center is also a
    room, and the room is open to any neighbor. <a href={withBase('/the-room')}>Read about the room.</a>
  </p>

  <section class="mt-14">
    <h2 class="font-serif-display text-2xl font-semibold text-charcoal">Start here</h2>
    <div class="mt-5 grid gap-5 sm:grid-cols-3">
      {#each paths as p}
        <a
          href={withBase(p.href)}
          class="block rounded-sm border-l-4 border-ochre bg-white/60 p-5 no-underline transition-colors hover:bg-white/80"
        >
          <h3 class="font-serif-display text-xl font-bold text-charcoal">{p.title}</h3>
          <p class="mt-2 text-base text-slate-covenant">{p.text}</p>
        </a>
      {/each}
    </div>
  </section>

  <section class="mt-14">
    <h2 class="font-serif-display text-2xl font-semibold text-charcoal">Latest writing</h2>
    {#if posts.length}
      <ul class="mt-5 space-y-6">
        {#each posts as post}
          <li>
            <a href={withBase(`/writing/${post.slug}`)} class="no-underline">
              <span class="font-serif-display text-xl font-semibold text-charcoal hover:text-ochre">
                {post.title}
              </span>
            </a>
            <p class="text-sm text-slate-covenant">{formatDate(post.date)}</p>
            {#if post.summary}<p class="mt-1 text-base">{post.summary}</p>{/if}
          </li>
        {/each}
      </ul>
      <p class="mt-6 text-base"><a href={withBase('/writing')}>All writing →</a></p>
    {:else}
      <p class="mt-4 text-base text-slate-covenant">The first pieces are on their way.</p>
    {/if}
  </section>

  <div class="mt-14"><NewsletterSignup /></div>

  <p class="mt-10 text-sm text-slate-covenant">
    Start with <a href={withBase('/what-we-believe')}>what I believe</a>, or read
    <a href={withBase('/about')}>about me</a>.
  </p>
</main>

<SiteFooter />
