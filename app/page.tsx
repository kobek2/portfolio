import { Contact } from '@/components/Contact'
import { ContentWrap } from '@/components/ContentWrap'
import { Initiatives } from '@/components/Initiatives'
import { Landing } from '@/components/Landing'
import { Rule } from '@/components/Rule'

export default function Home() {
  return (
    <ContentWrap>
      <Landing />
      <Rule />
      <Initiatives />
      <Rule />
      <Contact />
    </ContentWrap>
  )
}
