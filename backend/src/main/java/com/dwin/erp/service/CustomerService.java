package com.dwin.erp.service;

import com.dwin.erp.entity.Customer;
import com.dwin.erp.repository.CustomerRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.regex.Pattern;
import com.dwin.erp.exception.ResourceNotFoundException;

@Service
@RequiredArgsConstructor
@Slf4j
public class CustomerService {

    private final CustomerRepository customerRepository;
    private final JavaMailSender mailSender;

    private static final Pattern EMAIL_PATTERN = Pattern.compile("^[A-Za-z0-9+_.-]+@(.+)$");

    public Page<Customer> searchCustomers(String query, Pageable pageable) {
        Pageable p = (pageable == null) ? Pageable.unpaged() : pageable;
        return customerRepository.searchCustomers(query, p);
    }

    public Customer createCustomer(Customer customer) {
        if (!isValidEmail(customer.getEmail())) {
            throw new IllegalArgumentException("Invalid email format");
        }
        return customerRepository.save(customer);
    }

    public Page<Customer> getAllCustomers(Pageable pageable) {
        Pageable p = (pageable == null) ? Pageable.unpaged() : pageable;
        return customerRepository.findAll(p);
    }

    public Customer getCustomerById(Long id) {
        if (id == null)
            throw new IllegalArgumentException("ID cannot be null");
        return customerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found with id: " + id));
    }

    public Customer updateCustomerStatus(Long id, String status) {
        if (id == null)
            throw new IllegalArgumentException("ID cannot be null");
        Customer customer = customerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found with id: " + id));
        customer.setOrderStatus(status);
        return customerRepository.save(customer);
    }

    public Customer updateCustomer(Long id, Customer updatedCustomer) {
        if (id == null)
            throw new IllegalArgumentException("ID cannot be null");
        Customer customer = customerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found with id: " + id));

        customer.setName(updatedCustomer.getName());
        customer.setEmail(updatedCustomer.getEmail());
        customer.setPhone(updatedCustomer.getPhone());
        customer.setOrderId(updatedCustomer.getOrderId());
        if (updatedCustomer.getOrderDate() != null) {
            customer.setOrderDate(updatedCustomer.getOrderDate());
        }
        if (updatedCustomer.getOrderStatus() != null) {
            customer.setOrderStatus(updatedCustomer.getOrderStatus());
        }

        return customerRepository.save(customer);
    }

    public void deleteCustomer(Long id) {
        if (id == null)
            throw new IllegalArgumentException("ID cannot be null");
        Customer customer = customerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found with id: " + id));
        if (customer != null) {
            customerRepository.delete(customer);
        }
    }

    public void sendStatusEmails(List<Long> customerIds, String status) {
        if (customerIds == null || customerIds.isEmpty())
            return;
        List<Customer> customers = customerRepository.findAllById(customerIds);

        for (Customer customer : customers) {
            if (customer != null && isValidEmail(customer.getEmail())) {
                try {
                    sendEmail(customer, status);
                    log.info("Email sent successfully to {}", customer.getEmail());

                    // Update Database Status
                    customer.setOrderStatus(status);
                    customerRepository.save(customer);

                    // Rate limiting protection
                    Thread.sleep(200);
                } catch (Exception e) {
                    log.error("Failed to send email to {}: {}", customer.getEmail(), e.getMessage());
                }
            } else if (customer != null) {
                log.warn("Invalid email address for customer ID {}: {}", customer.getId(), customer.getEmail());
            }
        }
    }

    private void sendEmail(Customer customer, String status) throws Exception {
        if (customer == null) return;
        jakarta.mail.internet.MimeMessage message = mailSender.createMimeMessage();
        org.springframework.mail.javamail.MimeMessageHelper helper = new org.springframework.mail.javamail.MimeMessageHelper(
                message, true, "UTF-8");

        String statusColor;
        String statusText = status.replace("_", " ");

        switch (status.toUpperCase()) {
            case "SHIPPED":
                statusColor = "#FFC107";
                break;
            case "ON_THE_WAY":
                statusColor = "#FFE082";
                break;
            case "CONFIRMED":
                statusColor = "#4CAF50";
                break;
            case "DELIVERED":
                statusColor = "#2196F3";
                break;
            case "PENDING":
                statusColor = "#9E9E9E";
                break;
            default:
                statusColor = "#4f46e5";
        }

        String email = customer.getEmail();
        if (email != null) {
            helper.setTo(email);
        }
        helper.setSubject("Dwin ERP - Order Update: " + statusText + " (#" + customer.getOrderId() + ")");

        String htmlContent = "<!DOCTYPE html><html><head><meta name='viewport' content='width=device-width, initial-scale=1.0'></head>"
                + "<body style='margin: 0; padding: 20px; font-family: \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif; background-color: #f4f7fa; color: #333;'>"
                + "  <div style='max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.05);'>"
                + "    <div style='background-color: #1e293b; padding: 30px; text-align: center; color: #ffffff;'>"
                + "      <h2 style='margin: 0; font-size: 24px; letter-spacing: 1px;'>Dwin ERP Solutions</h2>"
                + "    </div>"
                + "    <div style='padding: 20px;'>"
                + "      <p style='font-size: 18px; margin-top: 0;'>Dear <strong>" + customer.getName()
                + "</strong>,</p>"
                + "      <p style='font-size: 16px; line-height: 1.6;'>Great news! Your order status has been updated. We are committed to providing you with the best service possible.</p>"
                + "      "
                + "      <div style='margin: 30px 0; padding: 25px; border: 1px solid #eef2f6; border-radius: 10px; background-color: #fafbfc;'>"
                + "        <h3 style='margin-top: 0; font-size: 14px; text-transform: uppercase; color: #64748b; letter-spacing: 1px;'>Order Summary</h3>"
                + "        <table style='width: 100%; border-collapse: collapse;'>"
                + "          <tr><td style='padding: 10px 0; color: #64748b;'>Order ID:</td><td style='padding: 10px 0; text-align: right; font-weight: 600;'>#"
                + customer.getOrderId() + "</td></tr>"
                + "          <tr><td style='padding: 10px 0; color: #64748b;'>Order Date:</td><td style='padding: 10px 0; text-align: right; font-weight: 600;'>"
                + (customer.getOrderDate() != null ? customer.getOrderDate().toString() : "N/A") + "</td></tr>"
                + "          <tr><td style='padding: 20px 0 10px 0; color: #64748b;'>Current Status:</td>"
                + "              <td style='padding: 20px 0 10px 0; text-align: right;'>"
                + "                <span style='background-color: " + statusColor
                + "; color: #ffffff; padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: bold; text-transform: uppercase;'>"
                + statusText + "</span>"
                + "              </td></tr>"
                + "        </table>"
                + "      </div>"
                + "      "
                + "      <p style='font-size: 15px; color: #475569;'>If you have any questions regarding your order, feel free to reply to this email or contact our support team at <a href='mailto:support@dwinerp.com' style='color: #4f46e5; text-decoration: none;'>support@dwinerp.com</a>.</p>"
                + "    </div>"
                + "    <div style='background-color: #f8fafc; padding: 25px; text-align: center; border-top: 1px solid #e2e8f0;'>"
                + "      <p style='margin: 0; font-size: 13px; color: #94a3b8;'>&copy; 2026 Dwin ERP Solutions. All rights reserved.</p>"
                + "      <p style='margin: 5px 0 0 0; font-size: 11px; color: #cbd5e1;'>This is an automated notification. Please do not reply directly to this message.</p>"
                + "    </div>"
                + "  </div>"
                + "</body></html>";

        helper.setText(htmlContent, true);
        mailSender.send(message);
    }

    private boolean isValidEmail(String email) {
        if (email == null)
            return false;
        return EMAIL_PATTERN.matcher(email).matches();
    }
}
