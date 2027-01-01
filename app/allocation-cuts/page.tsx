import InfoPageView from "@/components/info-page"
import { infoPage } from "@/lib/content"
import { pageMetadata } from "@/lib/pages"

export const metadata = pageMetadata("/allocation-cuts")

export default function Page() {
  return <InfoPageView page={infoPage("/allocation-cuts")} />
}
