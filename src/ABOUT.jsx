import React from 'react'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import TwitterIcon from '@mui/icons-material/Twitter';
import FacebookIcon from '@mui/icons-material/Facebook';
import YouTubeIcon from '@mui/icons-material/YouTube';

const ABOUT = () => {
  return (
    <main>
      <div className='acs'>
        <AccountCircleIcon/>
        <h4>CUSTOMER SERVICE</h4>  
      </div>
      <div>
        <Paper elevation={20} >
          <Typography variant='subtitle1'> Help Centre: Get All Shopping Solutions Here </Typography>
          <Typography variant='body2'>Once you place your order on any online shopping store, 
            the next obvious thing to do is wait for your product to arrive. 
            This wait can be quite anxiety-ridden if you do not get updates about your order or do not receive support post-delivery of your order.
            However, with the Flipkart Help Centre, your wait becomes exciting, 
            and your shopping experience becomes joyful,
            thanks to all the support it provides related to your order.
            With websites, like Flipkart, the entire shopping experience has gone through a major change. Now, you can conveniently shop any time, 
            These websites are one-stop destinations for all your needs and requirements. From skincare products to home appliances and groceries to 
            These websites provide you convenience, at the same time, a bitter experience can make online shopping a nightmare for many. To ensure 
            the Flipkart Help centre support offers every assistance that you need. From reporting specific delivered product-related issues to 
            the Flipkart Helpcentre has solutions to all your worries related to your orders. Furthermore, if you do not find a solution to your queries here,
            then you can use the Flipkart Help Centre number to get your issues solved.
            Keep reading to know more about Flipkart Help Centre and what all assistance you get here
          </Typography>
          <Typography variant='subtitle1'>24x7 Customer Care Support</Typography>
          <Typography variant='body2'>You can 24x7 Customer Care Support on the Flipkart Help Centre. 
            Any query or issue that you may possibly have while shopping on Flipkart is taken care here. 
            This page is easy to navigate, and you can get support almost immediately. Once you log onto your Flipkart account, 
            this page shows you your recent orders and let you report any issue. By clicking on the specific order, you can raise your query.
            It also has a chat option to ensure that your queries and issues are taken care of.
            Similarly, there are other options on this page that are created to assist you and to make your shopping experience hassle-free. 
            You can get support any time and get a satisfactory solution to your queries and issues within minutes. 
          </Typography>
        </Paper>
      </div>
      <div className='abttable'>
        <table >
          <tbody>
          <tr>
            <td>ABOUT</td>
            <td>HELP</td>
            <td>MAIL US</td>
            <td>ADDRESS</td>
          </tr>
          <tr>
            <td>Contact us   Information Enquiries</td>
            <td>Payment Returns   Cancelling</td>
            <td>web store Internet Private Limited,
              Buildings Alyssa, Begonia &Clove Embassy Tech Village,
              Outer Ring Road, Devarabeesanahalli Village,
              Bengaluru, 560103,
              Karnataka, India</td>
            <td>webstore Internet Private Limited,
              Buildings Alyssa, Begonia &Clove Embassy Tech Village,
              Outer Ring Road, Devarabeesanahalli Village,
              Bengaluru, 560103,
              Karnataka, India
              CIN : U51109KA2012PTC066107
              Telephone: 044-45614700 / 044-67415800</td>
          </tr>
          </tbody>
        </table>
        <p>_________________________________________________________________________________</p>
        <div className='ftic'>
       
          <FacebookIcon className='fticfb'/>
          <TwitterIcon className='ftictw'/>
          <WhatsAppIcon className='fticwh'/>
          <YouTubeIcon className='fticyt'/>
        
        </div>
      </div>
    </main>
    
  )
}

export default ABOUT