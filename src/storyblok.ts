import { defineStoryblokBlocks } from "@storyblok/astro";
import CallToAction from "./components/blocks/CallToAction.astro";
import ContactInfo from "./components/blocks/ContactInfo.astro";
import Divider from "./components/blocks/Divider.astro";
import Faq from "./components/blocks/Faq.astro";
import FaqItem from "./components/blocks/FaqItem.astro";
import FallbackBlock from "./components/blocks/FallbackBlock.astro";
import Footer from "./components/blocks/Footer.astro";
import Header from "./components/blocks/Header.astro";
import Hero from "./components/blocks/Hero.astro";
import ImageGallery from "./components/blocks/ImageGallery.astro";
import NavigationItem from "./components/blocks/NavigationItem.astro";
import Newsletter from "./components/blocks/Newsletter.astro";
import OfferCard from "./components/blocks/OfferCard.astro";
import OfferCards from "./components/blocks/OfferCards.astro";
import Page from "./components/blocks/Page.astro";
import Podcast from "./components/blocks/Podcast.astro";
import SocialLink from "./components/blocks/SocialLink.astro";
import TextSection from "./components/blocks/TextSection.astro";
import TextWithImage from "./components/blocks/TextWithImage.astro";
import Testimonials from "./components/blocks/Testimonials.astro";
import TestimonialItem from "./components/blocks/TestimonialItem.astro";
import Video from "./components/blocks/Video.astro";

export const { StoryblokBlock, StoryblokRichText } = defineStoryblokBlocks(() => ({
  components: {
    page: Page,
    hero: Hero,
    text_section: TextSection,
    text_with_image: TextWithImage,
    image_gallery: ImageGallery,
    offer_cards: OfferCards,
    offer_card: OfferCard,
    testimonials: Testimonials,
    testimonial_item: TestimonialItem,
    call_to_action: CallToAction,
    faq: Faq,
    faq_item: FaqItem,
    newsletter: Newsletter,
    podcast: Podcast,
    video: Video,
    divider: Divider,
    header: Header,
    footer: Footer,
    navigation_item: NavigationItem,
    social_link: SocialLink,
    contact_info: ContactInfo,
  },
  fallback: FallbackBlock,
}));
