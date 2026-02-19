import bcrypt from 'bcryptjs'

export const errorHelper = (formik, value) => {
    return {
        isInvalid: formik.errors[value] && formik.touched[value] ? true : false,
        errorMessage: formik.errors[value] && formik.touched[value] ? formik.errors[value] : ''
    }
}

export const hashPassword = async (password) => {
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)
    return hashedPassword
}

export const comparePassword = async (password, hash) => {
    const isMatch = await bcrypt.compare(password, hash)
    return isMatch
}




