import Title from '../components/Title'
import assets from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {

    return (
        <div>
            <div className='text-2xl text-center pt-8 border-t'>
                <Title text1={'ABOUT'} text2={'US'} />
            </div>
            <div className='my-10 flex flex-col md:flex-row gap-16'>
                <img className='w-full max-w-[450px]' src={assets.about_img} alt="About Forever" />
                <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
                    <p>Trendora, was born out of a passion for innovation and a desire to revolutionize the way people show online. Our journey began with a simple idea: to provide a platform where customers can eaisly discover, explore and purchase a wide range of products from the comfort of their homes.</p>
                    <p>Since our inception, we have worked tirelessy to create a diverse collection of high-quality products that cater to every taste and preferences. From fashion and beauty to electronics and home essentials, we offer an extensive collection sourced from tursted brands and suppliers.</p>
                    <b className='text-gray-800'>Our Mission</b>
                    <p>Our mission at trendora is to empower customer with choice, convenience, and confidence. we are dedicated to providing a seamless shopping experience that exceeds that exceeds expectations, from browsing and ordering to delivery and beyond.</p>
                </div>
            </div>

        <div className='text-4xl py-4'>
            <Title text1={'WHY'} text2={'CHOOSE US'} />
        </div>

        <div className='flex flex-col md:flex-row text-sm mb-20'>
            <div className='border ps-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
                <b>Quality Assurence:</b>
                <p className='text-gray-600'>We meticulously select the vet each product to ensure each meets our stringenth quality standards.</p>
            </div>
            <div className='border ps-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
                <b>Convinience:</b>
                <p className='text-gray-600'>user friendly interface and hassle-free ordering process, shopping has never been eaiser.</p>
            </div>
            <div className='border ps-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
                <b>Exceptional Customer Service:</b>
                <p className='text-gray-600'>Professionals is here to assist you the way, ensuring your satisfaction is our top priority.</p>
            </div>
        </div>

        <NewsletterBox  />

        </div>
    )
}

export default About
