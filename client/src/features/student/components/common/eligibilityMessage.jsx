import { CheckCircle2, AlertCircle, Info } from 'lucide-react'

const EligibilityMessage = ({ type = 'success', title, message, className = '' }) => {
  const styles = {
    success: {
      wrapper: 'border-[#B7E4C7] bg-[#F0FAF3]',
      icon: 'text-[#239653]',
      title: 'text-[#176B3A]',
      description: 'text-[#39734F]',
      Icon: CheckCircle2,
    },
    warning: {
      wrapper: 'border-[#F3D49B] bg-[#FFF9ED]',
      icon: 'text-[#C48624]',
      title: 'text-[#94600F]',
      description: 'text-[#86652F]',
      Icon: AlertCircle,
    },
    error: {
      wrapper: 'border-[#F2B8B8] bg-[#FFF3F3]',
      icon: 'text-[#D14343]',
      title: 'text-[#A52D2D]',
      description: 'text-[#8C4545]',
      Icon: AlertCircle,
    },
    info: {
      wrapper: 'border-[#B9D5F5] bg-[#F1F7FF]',
      icon: 'text-[#326CB0]',
      title: 'text-[#24558F]',
      description: 'text-[#47698F]',
      Icon: Info,
    },
  }

  const currentStyle = styles[type] || styles.success
  const Icon = currentStyle.Icon

  return (
    <div
      className={`flex items-start gap-3 rounded-xl border p-4 ${currentStyle.wrapper} ${className}`}
      role="status"
    >
      <Icon size={20} className={`mt-0.5 shrink-0 ${currentStyle.icon}`} />

      <div>
        {title && <h3 className={`text-sm font-semibold ${currentStyle.title}`}>{title}</h3>}

        {message && <p className={`mt-1 text-sm leading-6 ${currentStyle.description}`}>{message}</p>}
      </div>
    </div>
  )
}

export default EligibilityMessage
