"use client"
import SubmitButon from '@/components/common/SubmitButton'
import {useRouter} from "next/navigation";

const ProfileSetupSubmitBtn = () => {
    const {replace} = useRouter();
  return (
    <div>
      <SubmitButon onClick={() => replace("/checkout")}  title={"Submit"} />
    </div>
  )
}

export default ProfileSetupSubmitBtn
