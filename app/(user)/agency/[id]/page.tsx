'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FiArrowLeft } from 'react-icons/fi';
import AgencyCard from '../../../components/AgencyCard';
import { agencyCategories } from '../../../constants/agencyData';

export default function AgencyPageList() {
  const params = useParams();
  const router = useRouter();
  const [category, setCategory] = useState<string | null>(null);
  const [agencies, setAgencies] = useState<typeof agencyCategories[0]['agencies']>([]);

  useEffect(() => {
    const categoryId = params.id as string;
    const foundCategory = agencyCategories.find((cat) => cat.id === categoryId);
    
    if (foundCategory) {
      setCategory(foundCategory.name);
      setAgencies(foundCategory.agencies);
    }
  }, [params.id]);

  if (!category) {
    return (
      <div className="p-4">
        <p className="text-gray-500">Category not found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-full">
      {/* Header with Back Button */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => router.back()}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          aria-label="Go back"
        >
          <FiArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">{category}</h2>
          <p className="text-sm text-gray-500">{agencies.length} agencies available</p>
        </div>
      </div>

      {/* List of Agencies */}
      <section className="space-y-4">
        {agencies.map((agency) => (
          <AgencyCard
            key={agency.id}
            logo={agency.logo}
            name={agency.name}
            contactNumbers={agency.contactNumbers}
            email={agency.email}
            website={agency.website}
            facebook={agency.facebook}
            description={agency.description}
            available24_7={agency.available24_7}
            onCall={() => window.open(`tel:${agency.contactNumbers[0]?.replace(/[^0-9+]/g, '')}`)}
            onChat={() => router.push(`/quick-chat?agency=${agency.id}`)}
          />
        ))}
      </section>

      {agencies.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500">No agencies available in this category.</p>
        </div>
      )}
    </div>
  );
}
