import { motion } from 'framer-motion';
import { certificates } from '../data/certificates';
import SectionHeader from '../components/SectionHeader';
import CertificateCard from '../components/CertificateCard';

export default function CertificatesSection() {
  return (
    <section id="certificates" aria-labelledby="certificates-heading" className="editorial-section">
      <div className="editorial-container">
        <SectionHeader
          id="certificates-heading"
          index="05"
          eyebrow="Credentials"
          title="Certificates"
          serifAccent="& courses."
          description="Verified internships and coursework loaded from src/data/certificates.js."
        />

        {certificates.length === 0 ? (
          <p className="border border-dashed border-line-strong p-6 text-sm text-stone">
            No certificates configured yet. Add entries in <code>src/data/certificates.js</code>.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {certificates.map((cert, idx) => (
              <motion.div
                key={cert.id || cert.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="flex"
              >
                <CertificateCard certificate={cert} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
