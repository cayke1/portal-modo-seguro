import { BookOpen, CircleCheck, Clapperboard, FileText, ListChecks } from 'lucide-react'
import type { Metadata } from 'next'
import fechamentoData from '@content/fechamento.json'
import { Container } from '@/components/Container'
import { EmptyState } from '@/components/EmptyState'
import { FeatureCard } from '@/components/FeatureCard'
import { PageHeader } from '@/components/PageHeader'
import { SectionHeader } from '@/components/SectionHeader'
import { VideoEmbed } from '@/components/VideoEmbed'
import { isNonEmptyString } from '@/lib/validation'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Encerramento',
  description: 'Vídeo de encerramento do Modo Seguro e o que revisar antes de ir.',
}

export default function FechamentoPage() {
  const videoId: unknown = fechamentoData.videoId

  return (
    <>
      <PageHeader
        eyebrow="Encerramento"
        eyebrowIcon={Clapperboard}
        title="Vídeo de encerramento"
        lead="Um vídeo curto para fechar o curso: revisão dos cinco módulos e os cuidados que mais fazem diferença no dia a dia."
      />
      <Container size="narrow">
        {isNonEmptyString(videoId) ? (
          <VideoEmbed
            id={videoId}
            titulo="Vídeo de encerramento do Modo Seguro"
            rotulo="Assistir ao encerramento"
          />
        ) : (
          <EmptyState icon={Clapperboard} title="O vídeo de encerramento chega em breve">
            Enquanto isso, dá para revisar tudo pelos materiais abaixo.
          </EmptyState>
        )}
      </Container>
      <Container>
        <section className={styles.review} aria-labelledby="revisar">
          <SectionHeader
            id="revisar"
            eyebrow="Antes de ir"
            title="Revise e coloque em prática"
          />
          <div className={styles.grid}>
            <FeatureCard icon={BookOpen} title="Módulos" href="/modulos">
              As cinco microaulas e os textos de apoio continuam abertos.
            </FeatureCard>
            <FeatureCard icon={ListChecks} title="Checklist" href="/checklist">
              Marque o que você já fez para proteger suas contas.
            </FeatureCard>
            <FeatureCard icon={CircleCheck} title="Quiz" href="/quiz">
              Teste o que aprendeu com situações do dia a dia.
            </FeatureCard>
            <FeatureCard icon={FileText} title="Cartilha e infográficos" href="/cartilha">
              O resumo em PDF e imagens para mandar para a família.
            </FeatureCard>
          </div>
        </section>
      </Container>
    </>
  )
}
