import EventForm from '@/components/EventForm'

export default function Home() {

  return (
    <main className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-4xl mx-auto">

        <h1 className="text-4xl font-bold mb-8">
          Gestión Eventos Catering
        </h1>

        <EventForm />

      </div>

    </main>
  )
}