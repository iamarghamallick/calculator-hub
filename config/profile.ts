export const profile = {
  name: 'Argha Mallick',
  github: 'https://github.com/iamarghamallick',
  linkedin: 'https://www.linkedin.com/in/iamarghamallick/',
}
const address = process.env.NEXT_PUBLIC_EMAIL?.trim()
export const publicEmail = address && !address.endsWith('.example') ? address : ''
