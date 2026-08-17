import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Check, 
  Upload, 
  Trash2, 
  Lock, 
  Hourglass, 
  ArrowRight, 
  FileCheck, 
  CreditCard, 
  GraduationCap, 
  MapPin,
  CheckCircle2
} from 'lucide-react';
import { ScreenId } from '../../types';

interface KycVerificationScreenProps {
  onNavigate: (screen: ScreenId) => void;
  onBack?: () => void;
}

export const KycVerificationScreen: React.FC<KycVerificationScreenProps> = ({
  onNavigate,
  onBack
}) => {
  const [cniAttached, setCniAttached] = useState(false);
  const [diplomaAttached, setDiplomaAttached] = useState(true);
  const [residenceAttached, setResidenceAttached] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = () => {
    setIsSubmitted(true);
    setTimeout(() => {
      onNavigate('my_profile');
    }, 1500);
  };

  return (
    <div className="min-h-full bg-[#F6F7F2] pb-10">
      {/* Header */}
      <header className="px-4 py-3.5 flex items-center justify-between bg-white border-b border-slate-100 sticky top-0 z-20">
        <button
          id="kyc-back-btn"
          type="button"
          onClick={() => onBack ? onBack() : onNavigate('my_profile')}
          aria-label="Retour"
          className="w-9 h-9 rounded-full flex items-center justify-center text-slate-800 hover:bg-slate-100 active:scale-95 transition-all"
        >
          <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
        </button>

        <h1 className="text-[14px] font-extrabold text-slate-800 tracking-wider uppercase font-heading">
          ÉTAPE 2 SUR 3
        </h1>

        <div className="w-9"></div>
      </header>

      <div className="px-5 pt-4 space-y-5">
        {/* Stepper matching Image 3 */}
        <div className="flex items-center justify-between max-w-xs mx-auto py-2">
          {/* Step 1: Profil (Done) */}
          <div className="flex flex-col items-center">
            <div className="w-9 h-9 rounded-full bg-[#066746] text-white flex items-center justify-center font-bold text-sm shadow-xs">
              <Check className="w-5 h-5 stroke-[3]" />
            </div>
            <span className="text-[12px] font-bold text-[#066746] mt-1.5">
              Profil
            </span>
          </div>

          <div className="h-0.5 flex-1 bg-[#066746] mx-2 -mt-5"></div>

          {/* Step 2: Documents (Active) */}
          <div className="flex flex-col items-center">
            <div className="w-9 h-9 rounded-full bg-[#E57A34] text-white flex items-center justify-center font-bold text-sm shadow-xs ring-4 ring-orange-100">
              2
            </div>
            <span className="text-[12px] font-bold text-slate-900 mt-1.5">
              Documents
            </span>
          </div>

          <div className="h-0.5 flex-1 bg-slate-300 mx-2 -mt-5"></div>

          {/* Step 3: Terminé */}
          <div className="flex flex-col items-center">
            <div className="w-9 h-9 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-sm">
              3
            </div>
            <span className="text-[12px] font-medium text-slate-500 mt-1.5">
              Terminé
            </span>
          </div>
        </div>

        {/* Title Section */}
        <div>
          <h2 className="text-[24px] font-extrabold text-slate-900 font-heading leading-tight">
            Vérification de votre compte
          </h2>
          <p className="text-[14px] text-slate-600 mt-2 leading-relaxed">
            Aidez-nous à instaurer la confiance sur Find Me en soumettant vos documents. Cela permet de rassurer vos futurs clients.
          </p>
        </div>

        {/* Document 1: CNI */}
        <div className="bg-white rounded-3xl p-5 shadow-xs border border-slate-100/90">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#E8F5EE] flex items-center justify-center text-[#066746] flex-shrink-0">
              <CreditCard className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <h3 className="text-[15px] font-bold text-slate-900">
                Pièce d’identité (CNI, Passeport)
              </h3>
              <p className="text-[12.5px] text-slate-500 mt-0.5">
                Document officiel en cours de validité.
              </p>
            </div>
          </div>

          {cniAttached ? (
            <div className="mt-4 p-3 bg-[#F1F6F2] rounded-2xl border border-[#d2e4d6] flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-800 text-[13px] font-semibold">
                <CheckCircle2 className="w-4 h-4 text-[#066746]" />
                <span>CNI_recto_verso.jpg</span>
              </div>
              <button 
                type="button" 
                onClick={() => setCniAttached(false)}
                className="text-slate-400 hover:text-red-500 p-1"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              id="btn-add-cni"
              type="button"
              onClick={() => setCniAttached(true)}
              className="w-full mt-4 py-2.5 px-4 bg-white hover:bg-slate-50 border-2 border-[#066746] text-[#066746] font-bold rounded-2xl text-[14px] flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
            >
              <Upload className="w-4 h-4 stroke-[2.5]" />
              <span>Ajouter</span>
            </button>
          )}
        </div>

        {/* Document 2: Diplômes ou Certifications (with attached PDF matching Image 3) */}
        <div className="bg-white rounded-3xl p-5 shadow-xs border border-slate-100/90">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#E8F5EE] flex items-center justify-center text-[#066746] flex-shrink-0">
              <GraduationCap className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <h3 className="text-[15px] font-bold text-slate-900">
                Diplômes ou Certifications
              </h3>
              <p className="text-[12.5px] text-slate-500 mt-0.5">
                Prouvez vos compétences professionnelles.
              </p>
            </div>
          </div>

          {diplomaAttached ? (
            <div className="mt-4 p-3 bg-[#EEF4EF] rounded-2xl border border-[#cbe1d0] flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-800 text-[13px] font-bold">
                <CheckCircle2 className="w-4 h-4 text-[#066746]" />
                <span>certificat_plomberie_2023.pdf</span>
              </div>
              <button 
                id="btn-delete-diploma"
                type="button" 
                onClick={() => setDiplomaAttached(false)}
                className="text-slate-500 hover:text-red-500 p-1 transition-colors"
                aria-label="Supprimer le fichier"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              id="btn-add-diploma"
              type="button"
              onClick={() => setDiplomaAttached(true)}
              className="w-full mt-4 py-2.5 px-4 bg-white hover:bg-slate-50 border-2 border-[#066746] text-[#066746] font-bold rounded-2xl text-[14px] flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
            >
              <Upload className="w-4 h-4 stroke-[2.5]" />
              <span>Ajouter</span>
            </button>
          )}
        </div>

        {/* Document 3: Attestation de résidence */}
        <div className="bg-white rounded-3xl p-5 shadow-xs border border-slate-100/90">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#E8F5EE] flex items-center justify-center text-[#066746] flex-shrink-0">
              <MapPin className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <h3 className="text-[15px] font-bold text-slate-900">
                Attestation de résidence
              </h3>
              <p className="text-[12.5px] text-slate-500 mt-0.5">
                Facture récente (eau, électricité) ou quittance.
              </p>
            </div>
          </div>

          {residenceAttached ? (
            <div className="mt-4 p-3 bg-[#F1F6F2] rounded-2xl border border-[#d2e4d6] flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-800 text-[13px] font-semibold">
                <CheckCircle2 className="w-4 h-4 text-[#066746]" />
                <span>facture_cie_juillet2023.pdf</span>
              </div>
              <button 
                type="button" 
                onClick={() => setResidenceAttached(false)}
                className="text-slate-400 hover:text-red-500 p-1"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              id="btn-add-residence"
              type="button"
              onClick={() => setResidenceAttached(true)}
              className="w-full mt-4 py-2.5 px-4 bg-white hover:bg-slate-50 border-2 border-[#066746] text-[#066746] font-bold rounded-2xl text-[14px] flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
            >
              <Upload className="w-4 h-4 stroke-[2.5]" />
              <span>Ajouter</span>
            </button>
          )}
        </div>

        {/* Security callout matching Image 3 */}
        <div className="p-4 bg-[#EDF6F8] rounded-2xl flex items-start gap-3 text-slate-700">
          <Lock className="w-5 h-5 text-teal-700 flex-shrink-0 mt-0.5" />
          <p className="text-[12px] leading-relaxed">
            Vos documents sont stockés en toute sécurité et ne seront jamais partagés avec des tiers. Ils servent uniquement à valider votre profil.
          </p>
        </div>

        {/* Status indicator matching Image 3 */}
        <div className="p-3 bg-[#E5E3CD] rounded-2xl flex items-center justify-center gap-2 text-slate-800 font-bold text-[13px]">
          <Hourglass className="w-4 h-4 text-amber-800" />
          <span>Statut : En cours de vérification</span>
        </div>

        {/* Submit button matching Image 3 */}
        <button
          id="btn-submit-kyc"
          type="button"
          onClick={handleSubmit}
          className="w-full bg-[#066746] hover:bg-[#05573b] active:scale-[0.99] text-white font-bold py-4 px-4 rounded-2xl shadow-sm flex items-center justify-center gap-2 text-[15px] transition-all"
        >
          {isSubmitted ? (
            <>
              <CheckCircle2 className="w-5 h-5 animate-bounce" />
              <span>Dossier transmis !</span>
            </>
          ) : (
            <>
              <span>Soumettre pour vérification</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
